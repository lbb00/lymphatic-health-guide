import { useEffect, useRef } from 'react'

// 原创荧光造影示意。每条路径从远端向近端绘制，局部分支共用汇合点。
const vessels = [
  'M-20 454 Q85 362 94 306 T173 179 Q213 152 243 72 T299 -24',
  'M-30 299 Q37 271 65 205 T187 86 Q223 57 238 -17',
  'M-30 206 Q59 192 105 147 T187 86',
  'M94 306 Q83 271 109 239 T151 162 Q171 134 189 123 T243 72',
  'M-12 803 Q114 676 260 659 T476 540 Q548 438 609 392 T691 254 Q725 161 820 107 T941 -27',
  'M184 797 Q238 699 347 653 T476 540',
  'M290 786 Q309 716 426 637 T550 502 Q563 473 609 392',
  'M458 793 Q483 666 586 596 T659 458 Q644 400 674 356 T715 246 Q722 210 802 175 T892 85 Q938 36 1061 -12',
  'M619 800 Q587 719 605 661 T659 458',
  'M609 392 Q659 362 674 356',
  'M825 790 Q945 619 952 540 T1040 353 Q1111 266 1158 127 T1293 -40',
  'M1013 790 Q1041 660 1100 604 T1184 460 Q1211 401 1295 345 T1395 168 Q1406 109 1477 58',
  'M1131 787 Q1132 690 1194 609 T1256 481 Q1266 452 1342 359 T1395 168',
  'M1194 609 Q1193 531 1184 460',
  'M1229 800 Q1229 706 1316 611 T1397 475 Q1411 432 1478 391',
  'M1316 611 Q1399 538 1462 527',
]

function renderVessels(canvas: HTMLCanvasElement, width: number, height: number) {
  const ctx = canvas.getContext('2d')!
  const base = document.createElement('canvas')
  const field = base.getContext('2d')!
  base.width = canvas.width = width
  base.height = canvas.height = height
  const scale = Math.min(width / 920, height / 760, 1.4)
  // 以同一散射光斑叠加成像，亮芯向周围组织逐渐衰减。
  const spot = document.createElement('canvas')
  spot.width = spot.height = 96
  const brush = spot.getContext('2d')!
  const light = brush.createRadialGradient(48, 48, 0, 48, 48, 48)
  light.addColorStop(0, '#92ffaf')
  light.addColorStop(.08, '#4afb83aa')
  light.addColorStop(.23, '#24e46227')
  light.addColorStop(.55, '#09bb4509')
  light.addColorStop(1, '#00973400')
  brush.fillStyle = light
  brush.fillRect(0, 0, 96, 96)

  const tracks = vessels.map((d, i) => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path.setAttribute('d', d)
    const length = path.getTotalLength()
    const points = []
    for (let s = 0; s < length; s += 2) {
      const p = path.getPointAtLength(s)
      const t = s + i * 172
      const x = p.x * width / 1440 + scale * (4 * Math.sin(t / 15) + 1.4 * Math.sin(t / 5))
      const y = p.y * height / 760 + scale * 2 * Math.cos(t / 8)
      const radius = scale * (24 + 7 * Math.sin(t / 35) + 3 * Math.sin(t / 7) + 4 * (i % 3))
      const strength = (.081 + .032 * Math.sin(t / 70) + .023 * Math.cos(t / 18)) * (i % 3 === 1 ? 1 : .62)
        * (.9 + .22 * Math.sin(t * 3.34))
      field.globalAlpha = strength
      field.drawImage(spot, x - radius, y - radius, radius * 2, radius * 2)
      points.push({ x, y, radius, strength })
    }
    return points
  })

  return (seconds: number) => {
    ctx.globalAlpha = 1
    ctx.clearRect(0, 0, width, height)
    ctx.drawImage(base, 0, 0)
    tracks.forEach((track, i) => {
      const span = 34 + i % 4 * 12
      const center = (seconds * (24 + i % 5 * 4) + i * 107) % (track.length + 2 * span) - span
      for (let j = Math.max(0, Math.ceil(center - span)); j < Math.min(track.length, center + span); j++) {
        const { x, y, radius, strength } = track[j]
        ctx.globalAlpha = strength * (1 + Math.cos(Math.PI * (j - center) / span)) * 1.8
        ctx.drawImage(spot, x - radius, y - radius, radius * 2, radius * 2)
      }
    })
  }
}

export default function HeroNetwork() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let draw: ((time: number) => void) | undefined
    let frame = 0
    let last = 0
    let visible = false
    function animate(time: number) {
      if (time - last >= 1000 / 24) {
        draw?.(time / 1000)
        last = time
      }
      frame = requestAnimationFrame(animate)
    }
    function update() {
      cancelAnimationFrame(frame)
      if (motion.matches) draw?.(0)
      else if (visible && draw) frame = requestAnimationFrame(animate)
    }
    const size = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = canvas
      if (!clientWidth || !clientHeight) {
        cancelAnimationFrame(frame)
        draw = undefined
        return
      }
      draw = renderVessels(canvas, clientWidth, clientHeight)
      draw(0)
      update()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    size.observe(canvas)
    observer.observe(canvas)
    motion.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      size.disconnect()
      motion.removeEventListener('change', update)
    }
  }, [])
  return <canvas className="hero-network" ref={ref} aria-hidden="true" />
}
