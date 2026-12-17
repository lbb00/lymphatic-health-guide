import { readFileSync, writeFileSync } from 'node:fs'

// Extract the skin mesh from the published Human Atlas BodyParts3D conversion.
const [manifestPath, chunkPath, outputPath] = process.argv.slice(2)
if (!manifestPath || !chunkPath || !outputPath) throw new Error('Usage: node extract-bodyparts-skin.mjs atlas.json body-10.bin output.glb')
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
const skin = manifest.parts.find(part => part.id === 'FJ2810' && part.conceptId === 'FMA7163')
if (!skin || !manifest.chunks[skin.chunk].url.endsWith('body-10.bin')) throw new Error('Expected BodyParts3D skin mesh not found')
const chunk = readFileSync(chunkPath)
const parts = [
  chunk.subarray(skin.positions, skin.positions + skin.vertexCount * 12),
  chunk.subarray(skin.normals, skin.normals + skin.vertexCount * 6),
  chunk.subarray(skin.indices, skin.indices + skin.indexCount * 4),
]
if (parts.some((part, i) => part.length !== [skin.vertexCount * 12, skin.vertexCount * 6, skin.indexCount * 4][i])) throw new Error('Incomplete geometry')
let offset = 0
const buffers = []
const bufferViews = parts.map(part => {
  const padding = (4 - offset % 4) % 4
  if (padding) { buffers.push(Buffer.alloc(padding)); offset += padding }
  const view = { buffer: 0, byteOffset: offset, byteLength: part.length }
  buffers.push(part)
  offset += part.length
  return view
})
const binary = Buffer.concat(buffers)
const gltf = {
  asset: { version: '2.0', generator: 'extract-bodyparts-skin.mjs', copyright: 'BodyParts3D, © The Database Center for Life Science, CC BY 4.0; adapted from ashemag/human-atlas' },
  scene: 0, scenes: [{ nodes: [0] }], nodes: [{ name: 'BodyParts3D skin FMA7163', mesh: 0 }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2 }] }],
  buffers: [{ byteLength: binary.length }], bufferViews,
  accessors: [
    { bufferView: 0, componentType: 5126, count: skin.vertexCount, type: 'VEC3', min: skin.bounds[0], max: skin.bounds[1] },
    { bufferView: 1, componentType: 5122, normalized: true, count: skin.vertexCount, type: 'VEC3' },
    { bufferView: 2, componentType: 5125, count: skin.indexCount, type: 'SCALAR' },
  ],
}
const rawJson = Buffer.from(JSON.stringify(gltf))
const json = Buffer.concat([rawJson, Buffer.alloc((4 - rawJson.length % 4) % 4, 0x20)])
const header = Buffer.alloc(12)
header.write('glTF'); header.writeUInt32LE(2, 4); header.writeUInt32LE(12 + 8 + json.length + 8 + binary.length, 8)
const jsonHeader = Buffer.alloc(8); jsonHeader.writeUInt32LE(json.length); jsonHeader.write('JSON', 4)
const binHeader = Buffer.alloc(8); binHeader.writeUInt32LE(binary.length); binHeader.write('BIN\0', 4)
writeFileSync(outputPath, Buffer.concat([header, jsonHeader, json, binHeader, binary]))
