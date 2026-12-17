import {
  ACESFilmicToneMapping, Group, Mesh, MeshPhysicalMaterial, PerspectiveCamera, PMREMGenerator,
  PointLight, Scene, SphereGeometry, TorusGeometry, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const COLORS = ['#1a8f6c', '#3fc295', '#a6ecce', '#f4fbf7']

// Draws the turning rings. Returns a function that cleans everything up.
export function startRings(canvas, { still }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = ACESFilmicToneMapping
  const scene = new Scene()
  const camera = new PerspectiveCamera(30, 1, 0.1, 50)
  camera.position.z = 10.6
  const pmrem = new PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03)
  scene.environment = env.texture
  scene.environmentIntensity = 0.8
  const light = new PointLight('#ffffff', 70)
  light.position.set(4, 5, 6)
  scene.add(light)

  const group = new Group()
  scene.add(group)
  const shine = (color) => new MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 0.9, clearcoatRoughness: 0.12 })
  const rings = COLORS.map((color, i) => {
    const ring = new Mesh(new TorusGeometry(2.35 - i * 0.52, 0.2, 40, 140), shine(color))
    group.add(ring)
    return ring
  })
  const ball = new Mesh(new SphereGeometry(0.6, 48, 48), shine('#ffb01f'))
  group.add(ball)

  const aim = { x: 0, y: 0 }
  let frame = 0
  let seen = true
  let time = 0
  let last = 0

  const draw = () => {
    rings.forEach((ring, i) => {
      const speed = 0.16 + i * 0.09
      ring.rotation.set(0.25 + i * 0.28 + Math.sin(time * speed) * 0.75, -0.5 + i * 0.3 + time * speed * (i % 2 ? -1 : 1), 0)
    })
    group.rotation.x += (aim.y * 0.35 - group.rotation.x) * 0.06
    group.rotation.y += (aim.x * 0.5 - group.rotation.y) * 0.06
    ball.position.y = Math.sin(time * 1.1) * 0.09
    renderer.render(scene, camera)
  }
  const loop = (now) => {
    time += Math.min(now - last, 50) / 1000
    last = now
    draw()
    frame = requestAnimationFrame(loop)
  }
  const run = () => {
    cancelAnimationFrame(frame)
    if (seen && !still && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(loop) }
  }
  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    draw()
  })
  resize.observe(canvas)
  const watch = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run() })
  watch.observe(canvas)
  const point = (e) => { aim.x = (e.clientX / innerWidth) * 2 - 1; aim.y = (e.clientY / innerHeight) * 2 - 1 }
  if (!still) addEventListener('pointermove', point, { passive: true })
  document.addEventListener('visibilitychange', run)

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    watch.disconnect()
    removeEventListener('pointermove', point)
    document.removeEventListener('visibilitychange', run)
    group.children.forEach((m) => { m.geometry.dispose(); m.material.dispose() })
    env.dispose()
    pmrem.dispose()
    renderer.dispose()
  }
}
