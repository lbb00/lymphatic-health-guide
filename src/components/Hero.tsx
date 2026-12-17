import { sitePath } from '../sitePath'
import { Suspense, useMemo, useRef, useState } from 'react'
import { useLocale } from '../i18n'
import { Canvas, useFrame, type RootState } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import type { OrbitControls as Controls } from 'three-stdlib'
import { Box3, Mesh, MeshStandardMaterial, Spherical, Vector3 } from 'three'
import './HeroNetwork.css'
import HeroNetwork from './HeroNetwork'

function BodyReference() {
  const { scene } = useGLTF(sitePath('/models/bodyparts-skin.glb'))
  return scene.children.map(mesh => mesh instanceof Mesh && (
    <mesh key={mesh.uuid} geometry={mesh.geometry} matrix={mesh.matrix} matrixAutoUpdate={false} renderOrder={1}>
      <shaderMaterial transparent depthWrite={false}
        vertexShader={`
          varying float rim;
          void main() {
            vec4 p = modelViewMatrix * vec4(position, 1.);
            vec3 n = normalize(normalMatrix * normal);
            rim = pow(1. - abs(dot(n, normalize(-p.xyz))), 2.);
            gl_Position = projectionMatrix * p;
          }`}
        fragmentShader={`
          varying float rim;
          void main() {
            gl_FragColor = vec4(.24, .43, .48, .075 + .28 * rim);
            #include <colorspace_fragment>
          }`}
      />
    </mesh>
  ))
}

function LymphaticModel() {
  const { scene } = useGLTF(sitePath('/models/umcg-lymphatic.glb'))
  return scene.children.map(mesh => {
    if (!(mesh instanceof Mesh) || !(mesh.material instanceof MeshStandardMaterial)) return null
    const node = mesh.material.name === 'Lymph nodes'
    const color = node ? '#ffbb57' : '#94e2ec'
    return (
      <mesh key={mesh.uuid} geometry={mesh.geometry} matrix={mesh.matrix} matrixAutoUpdate={false}>
        <meshStandardMaterial
          color={color}
          roughness={node ? 0.5 : 0.6}
          emissive={color}
          emissiveIntensity={node ? 0.45 : 0.5}
        />
      </mesh>
    )
  })
}

// UMCG 模型纵坐标范围：全身 0.01–1.58，上肢 0.72–1.43，下肢 0.01–0.89。
const views = [
  { zh: '全身', en: 'Full body', y: 0.86, distance: 2.7 },
  { zh: '手臂', en: 'Arms', y: 1.075, distance: 1.25 },
  { zh: '腿部', en: 'Legs', y: 0.45, distance: 1.48 },
]

const minDistance = 0.42
const maxDistance = 4
const fieldOfView = 38
const initialTarget = new Vector3(0, views[0].y, 0)
type Move = { target: Vector3; offset: Spherical }

function CameraControls({ move }: { move: React.MutableRefObject<Move | null> }) {
  const controls = useRef<Controls>(null)
  const start = useRef<number | null>(null)
  const autoRotate = useRef(true)
  const offset = useMemo(() => new Spherical(), [])
  const motion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)'), [])

  useFrame(({ camera, clock, invalidate }, delta) => {
    const orbit = controls.current
    if (!orbit) return
    const next = move.current
    if (next || motion.matches) autoRotate.current = false
    if (autoRotate.current) {
      start.current ??= clock.elapsedTime
      const progress = Math.min((clock.elapsedTime - start.current) / 6, 1)
      camera.position.setFromSphericalCoords(views[0].distance, Math.PI / 2, Math.PI * progress).add(orbit.target)
      orbit.update()
      if (progress < 1) invalidate()
      else autoRotate.current = false
    }
    if (!next) return

    // 球面插值使背面复位时相机始终绕着模型移动。
    offset.setFromVector3(camera.position.sub(orbit.target))
    const end = Math.abs(offset.radius - next.offset.radius) + Math.abs(offset.theta - next.offset.theta)
      + Math.abs(offset.phi - next.offset.phi) + orbit.target.distanceTo(next.target) < 0.001
    const step = end || motion.matches ? 1 : 1 - Math.exp(-12 * Math.min(delta, 0.05))
    offset.radius += (next.offset.radius - offset.radius) * step
    offset.theta += (next.offset.theta - offset.theta) * step
    offset.phi += (next.offset.phi - offset.phi) * step
    orbit.target.lerp(next.target, step)
    camera.position.setFromSpherical(offset).add(orbit.target)
    orbit.update()
    if (step === 1) move.current = null
    else invalidate()
  })
  return <OrbitControls ref={controls} target={initialTarget} enableDamping={false}
    minDistance={minDistance} maxDistance={maxDistance} enablePan={false} enableZoom
    onStart={() => { autoRotate.current = false; move.current = null }} />
}

export default function Hero() {
  const en = useLocale().locale === 'en'
  const [view, setView] = useState(0)
  const toolbar = useRef<HTMLDivElement>(null)
  const move = useRef<Move | null>(null)
  const [scene, setScene] = useState<RootState | null>(null)
  function selectView(index: number) {
    const { y, distance } = views[index]
    // 用两层模型的最前端和最大横向跨度计算透视取景，双手避开控制区。
    const width = (scene?.gl.domElement.clientWidth ?? 0) - 2 * (toolbar.current?.offsetWidth ?? 0)
    let radius = distance
    if (index === 1 && scene && width > 0) {
      const bounds = new Box3().setFromObject(scene.scene)
      if (!bounds.isEmpty()) {
        const halfWidth = Math.max(-bounds.min.x, bounds.max.x)
        const slope = Math.tan(fieldOfView * Math.PI / 360) * width / scene.gl.domElement.clientHeight
        radius = Math.min(maxDistance, Math.max(distance, bounds.max.z + halfWidth / slope))
      }
    }
    setView(index)
    move.current = { target: new Vector3(0, y, 0), offset: new Spherical(radius, Math.PI / 2, 0) }
    scene?.invalidate()
  }
  function zoom(scale: number) {
    if (!scene) return
    const { camera, invalidate } = scene
    const target = move.current?.target ?? new Vector3(0, views[view].y, 0)
    const offset = move.current?.offset ?? new Spherical().setFromVector3(camera.position.clone().sub(target))
    offset.radius = Math.max(minDistance, Math.min(maxDistance, offset.radius * scale))
    move.current = { target, offset }
    invalidate()
  }
  return (
    <section className="hero hero--home" id="top" aria-labelledby="hero-title">
      <HeroNetwork />
      <div className="hero-copy">
        <h1 id="hero-title">{en ? 'Lymphedema' : '淋巴水肿'}</h1>
        <p>{en ? 'Lymphedema is chronic swelling caused by a buildup of protein-rich lymph fluid in tissue. It can develop after lymph node removal or radiation therapy for cancer.' : '富含蛋白质的淋巴液在组织中积聚，引起慢性肿胀。肿瘤治疗中，接受过淋巴结清扫或放疗的人更容易出现淋巴水肿。'}</p>
        <div className="hero-actions">
          <a href={sitePath('/basics/#basics')}>{en ? 'Causes and stages' : '病因与分期'}</a>
          <a href={sitePath('/cdt/#cdt')}>{en ? 'Daily care' : '日常护理'}</a>
          <a href={sitePath('/erysipelas/#erysipelas')}>{en ? 'Signs of infection' : '识别感染'}</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="views" role="group" aria-label={en ? 'Model view' : '模型视角'}>
          {views.map(({zh, en: english}, index) =>
            <button key={zh} aria-pressed={view === index} onClick={() => selectView(index)}>{en ? english : zh}</button>)}
        </div>
        <div className="hero-canvas"
          aria-label={en ? '3D model of lymphatic vessels and lymph nodes' : '人体淋巴管与淋巴结三维模型'}>
          <Canvas camera={{ position: [0, views[0].y, views[0].distance], fov: fieldOfView }} dpr={[1, 2]} frameloop="demand"
            onCreated={state => { setScene(state); state.invalidate() }} gl={{ antialias: true }} fallback={<p>{en ? '3D model unavailable' : '无法显示 3D 模型'}</p>}>
            <ambientLight intensity={1.15} />
            <directionalLight position={[3, 4, 5]} intensity={1.65} color="#d8f3f2" />
            <directionalLight position={[-4, 1, -3]} intensity={0.75} color="#498a96" />
            <Suspense fallback={null}>
              <BodyReference />
              <LymphaticModel />
              <CameraControls move={move} />
            </Suspense>
          </Canvas>
        </div>
        <div className="model-bar">
          <div className="model-key"><span>{en ? 'Lymph vessels' : '淋巴管'}</span><span>{en ? 'Lymph nodes' : '淋巴结'}</span></div>
          <div className="model-controls" ref={toolbar}>
            <button className="zoom-in" aria-label={en ? 'Zoom in' : '放大'} onClick={() => zoom(0.8)}><Plus size={19} strokeWidth={1.6} aria-hidden="true" /></button>
            <button aria-label={en ? 'Zoom out' : '缩小'} onClick={() => zoom(1.25)}><Minus size={19} strokeWidth={1.6} aria-hidden="true" /></button>
            <button className="reset" aria-label={en ? 'Reset view' : '重置视角'} onClick={() => selectView(0)}>
              <RotateCcw size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="hero-caption">
          <span><a href="https://sketchfab.com/3d-models/lymphatic-system-an-overview-00d877fa9fbc44218237dbc0a4cc96e1" target="_blank" rel="noreferrer">E-learning UMCG · CC BY-NC-SA 4.0 ↗</a>{' · '}<a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noreferrer">BodyParts3D · CC BY 4.0</a></span>
        </div>
      </div>
    </section>
  )
}
