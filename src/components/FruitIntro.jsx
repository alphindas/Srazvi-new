import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import * as THREE from 'three'

const CAPTIONS = ['Picked fresh.', 'Sliced thin.', 'Made crisp.', 'Full of colour.', 'Small bites. Big celebrations.']
const FRUITS = ['apple', 'orange', 'banana', 'guava']
const PER = 6
const ramp = (p, a, b) => THREE.MathUtils.smoothstep(p, a, b)
const mix = THREE.MathUtils.lerp
const WHITE = new THREE.Color('#ffffff')
const CRISP = new THREE.Color('#f2bd6b')

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'))
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// Cut face of each fruit, drawn in code so no image files are needed.
const sliceTex = (kind) => canvasTex(256, 256, (g) => {
  const dot = (x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill() }
  const around = (n, d, fn) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; fn(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, a) } }
  const oval = (x, y, a, rx, ry, color) => { g.fillStyle = color; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, Math.PI * 2); g.fill() }
  if (kind === 'apple') {
    dot(128, 128, 128, '#c62f2b'); dot(128, 128, 118, '#fbefcb'); dot(128, 128, 38, '#f1dea6')
    around(5, 22, (x, y, a) => oval(x, y, a, 13, 6, '#5a3217'))
  } else if (kind === 'orange') {
    dot(128, 128, 128, '#ee8312'); dot(128, 128, 114, '#fde4b5')
    around(10, 0, (x, y, a) => { g.fillStyle = '#f9a11f'; g.beginPath(); g.moveTo(128, 128); g.arc(128, 128, 104, a + 0.04, a + 0.58); g.fill() })
    dot(128, 128, 12, '#fde4b5')
  } else if (kind === 'banana') {
    dot(128, 128, 128, '#e8cd72'); dot(128, 128, 116, '#fbf0bd')
    around(3, 24, (x, y, a) => oval(x, y, a, 28, 12, '#efdb8f'))
    around(14, 34, (x, y) => dot(x, y, 4, '#8a6a2c'))
  } else {
    dot(128, 128, 128, '#7fa83f'); dot(128, 128, 116, '#eef2d2'); dot(128, 128, 76, '#f08f8c')
    around(16, 52, (x, y) => dot(x, y, 6, '#f8dcae'))
    around(7, 26, (x, y) => dot(x, y, 5, '#f8dcae'))
  }
})

// Flat disc with a second "curled" shape, so a slice can bend into a chip.
function sliceGeo() {
  const g = new THREE.RingGeometry(0.001, 0.46, 40, 8)
  const bent = g.attributes.position.clone()
  for (let i = 0; i < bent.count; i++) {
    const x = bent.getX(i)
    const y = bent.getY(i)
    bent.setZ(i, (x * x - y * y) * 1.1 + Math.sin(Math.atan2(y, x) * 6) * Math.hypot(x, y) * 0.07)
  }
  g.morphAttributes.position = [bent]
  return g
}

function Whole({ kind }) {
  const apple = useMemo(() => new THREE.LatheGeometry(
    [[0, -0.62], [0.3, -0.72], [0.62, -0.5], [0.75, 0], [0.7, 0.42], [0.45, 0.66], [0.2, 0.64], [0, 0.5]].map(([x, y]) => new THREE.Vector2(x, y)), 48), [])
  const banana = useMemo(() => new THREE.CatmullRomCurve3([[-0.9, 0.35, 0], [-0.4, -0.12, 0], [0.3, -0.2, 0], [0.9, 0.3, 0]].map((v) => new THREE.Vector3(...v))), [])
  const skin = (color, rough = 0.45) => <meshStandardMaterial color={color} roughness={rough} />
  const stem = (y) => <mesh position={[0.04, y, 0]} rotation-z={-0.3}><cylinderGeometry args={[0.035, 0.05, 0.32]} />{skin('#5b3a1e')}</mesh>
  if (kind === 'banana') return (
    <group>
      <mesh><tubeGeometry args={[banana, 48, 0.25, 16]} />{skin('#f4cc2f')}</mesh>
      {[0, 1].map((t) => <mesh key={t} position={banana.getPoint(t)}><sphereGeometry args={[0.25, 16, 16]} />{skin(t ? '#8b7a24' : '#5b3a1e')}</mesh>)}
    </group>
  )
  if (kind === 'apple') return <group><mesh geometry={apple}>{skin('#c8302c', 0.3)}</mesh>{stem(0.68)}</group>
  return (
    <group>
      <mesh scale={kind === 'guava' ? [0.9, 1.05, 0.9] : 1}><sphereGeometry args={[0.72, 48, 48]} />{skin(kind === 'guava' ? '#9cbf4a' : '#f28a17', 0.6)}</mesh>
      {stem(0.8)}
    </group>
  )
}

function Pouch() {
  const label = useMemo(() => canvasTex(512, 256, (g) => {
    g.fillStyle = '#f8faf7'; g.fillRect(0, 0, 512, 256)
    g.fillStyle = '#1e4619'; g.textAlign = 'center'
    g.font = '600 96px "Playfair Display", Georgia, serif'; g.fillText('SRAZVI', 256, 130)
    g.font = '36px Inter, sans-serif'; g.fillText('Fruit chips', 256, 200)
  }), [])
  return (
    <group>
      <mesh><boxGeometry args={[2.3, 2.9, 0.7]} /><meshStandardMaterial color="#c4924f" roughness={0.85} /></mesh>
      <mesh position={[0, 1.55, 0]}><boxGeometry args={[2.3, 0.22, 0.2]} /><meshStandardMaterial color="#a97a3d" /></mesh>
      <mesh position={[0, -0.1, 0.36]}><planeGeometry args={[1.7, 0.85]} /><meshBasicMaterial map={label} toneMapped={false} /></mesh>
    </group>
  )
}

function Scene({ progress }) {
  const wholes = useRef([])
  const chips = useRef([])
  const pouch = useRef()
  const world = useRef()
  const { width } = useThree((s) => s.viewport)
  const narrow = width < 6
  const geo = useMemo(sliceGeo, [])
  const tex = useMemo(() => FRUITS.map(sliceTex), [])
  const homes = narrow ? [[-1, 0.8], [1, 0.8], [-1, -1.3], [1, -1.3]] : [[-3.3, -0.4], [-1.1, -0.7], [1.1, -0.4], [3.3, -0.7]]

  useFrame(({ clock }) => {
    const p = progress.current
    const t = clock.elapsedTime
    world.current.scale.setScalar(Math.min(1, width / (narrow ? 4.2 : 9)))
    const cut = ramp(p, 0.18, 0.34)
    wholes.current.forEach((w, i) => {
      w.position.set(homes[i][0], homes[i][1] + Math.sin(t + i * 1.7) * 0.12, 0)
      w.rotation.y = t * 0.35 + i + p * 6
      w.scale.setScalar(1 - cut)
      w.visible = cut < 0.99
    })
    const curl = ramp(p, 0.4, 0.55)
    const swirl = ramp(p, 0.56, 0.68)
    chips.current.forEach((c, n) => {
      const f = Math.floor(n / PER)
      const k = n % PER
      const fan = k - (PER - 1) / 2
      const a = (n / chips.current.length) * Math.PI * 2 * 5 + t * 0.4 + p * 5
      const drop = ramp(p, 0.72 + (n % 8) * 0.012, 0.82 + (n % 8) * 0.012)
      const r = 1.3 + (n % 4) * 0.55
      let x = mix(homes[f][0] + fan * 0.2 * cut, Math.cos(a) * r * (narrow ? 0.65 : 1.5), swirl)
      let y = mix(homes[f][1] + fan * 0.12 * cut, Math.sin(a) * r * 0.75 - 0.4, swirl)
      let z = mix(fan * 0.22 * cut, Math.sin(a * 2) * 0.8, swirl)
      x = mix(x, (k - 2.5) * 0.14, drop)
      y = mix(y, -0.7, drop) + Math.sin(drop * Math.PI) * 1.4
      z = mix(z, 0, drop)
      c.position.set(x, y, z)
      c.rotation.set(-0.35 * cut + swirl * (a + k), 0.5 * cut + swirl * t * 0.6, n + swirl * a)
      c.scale.setScalar(cut * (1 - ramp(drop, 0.8, 1)))
      c.visible = cut > 0.01 && drop < 0.99
      c.morphTargetInfluences[0] = curl
      c.material.color.copy(WHITE).lerp(CRISP, curl)
    })
    const rise = ramp(p, 0.66, 0.76)
    pouch.current.position.y = mix(-6, -1.1, rise)
    pouch.current.rotation.y = mix(-0.9, 0, ramp(p, 0.8, 0.96)) + Math.sin(t) * 0.05
    pouch.current.visible = rise > 0.01
  })

  return (
    <group ref={world}>
      {FRUITS.map((kind, i) => <group key={kind} ref={(el) => { wholes.current[i] = el }}><Whole kind={kind} /></group>)}
      {FRUITS.flatMap((kind, f) => Array.from({ length: PER }, (_, k) => (
        <mesh key={kind + k} args={[geo]} ref={(el) => { chips.current[f * PER + k] = el }}>
          <meshStandardMaterial map={tex[f]} side={THREE.DoubleSide} roughness={0.7} />
        </mesh>
      )))}
      <group ref={pouch}><Pouch /></group>
    </group>
  )
}

export default function FruitIntro() {
  const wrap = useRef(null)
  const progress = useRef(0)
  const [step, setStep] = useState(0)
  const reduce = useReducedMotion()
  const inView = useInView(wrap)
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    progress.current = p
    setStep(p < 0.18 ? 0 : p < 0.4 ? 1 : p < 0.58 ? 2 : p < 0.74 ? 3 : 4)
  })
  if (reduce) return null

  const skip = () => window.scrollTo({ top: wrap.current.offsetTop + wrap.current.offsetHeight, behavior: 'smooth' })
  return (
    <section ref={wrap} aria-label="How our fruit chips are made" style={{ height: '450vh', background: 'radial-gradient(circle at 50% 55%, #f8faf7, #dbe8d6)' }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Canvas frameloop={inView ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 9], fov: 40 }}>
          <ambientLight intensity={1.3} />
          <directionalLight position={[4, 5, 6]} intensity={1.8} />
          <Scene progress={progress} />
        </Canvas>
        <h2 aria-live="polite" className="pointer-events-none absolute inset-x-0 top-28 px-6 text-center font-display text-4xl font-semibold text-sraz-deep md:text-6xl">{CAPTIONS[step]}</h2>
        <button onClick={skip} className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-sraz bg-cream px-6 py-2.5 text-sm text-sraz-deep">Skip intro</button>
      </div>
    </section>
  )
}
