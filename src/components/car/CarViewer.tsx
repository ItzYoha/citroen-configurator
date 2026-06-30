import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const CAR_COLORS = [
  { id: 'white', hex: '#F0F0ED', name: 'Polar White' },
  { id: 'black', hex: '#1A1A1A', name: 'Perla Nera' },
  { id: 'red', hex: '#C8001A', name: 'Rouge Elixir' },
  { id: 'blue', hex: '#1B4B8E', name: 'Bleu Cosmo' },
  { id: 'grey', hex: '#8A8A8A', name: 'Gris Platinium' },
  { id: 'green', hex: '#2D5A3D', name: 'Vert Amazonie' },
]

export { CAR_COLORS }

const CAMERA_PRESETS = {
  exterior: { position: new THREE.Vector3(5.5, 2.2, 7), target: new THREE.Vector3(0, 0.3, 0) },
  interior: { position: new THREE.Vector3(0.2, 1.1, 0.2), target: new THREE.Vector3(1.5, 0.9, 0) },
}

type ViewTab = 'color' | 'exterior' | 'interior'

interface CarViewerProps {
  color: string
  activeTab: ViewTab
  onTabChange: (tab: ViewTab) => void
  onColorChange: (hex: string) => void
}

export default function CarViewer({ color, activeTab, onTabChange, onColorChange }: CarViewerProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const mountRef = useRef<HTMLDivElement>(null)
  const carGroupRef = useRef<THREE.Group | null>(null)
  const frameRef = useRef<number>(0)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const controlsRef = useRef<OrbitControls | null>(null)

  // Camera animation
  const animateCamera = (preset: typeof CAMERA_PRESETS.exterior) => {
    const camera = cameraRef.current
    const controls = controlsRef.current
    if (!camera || !controls) return
    setIsAnimating(true)
    controls.autoRotate = false
    controls.enabled = false
    const startPos = camera.position.clone()
    const startTarget = controls.target.clone()
    const endPos = preset.position.clone()
    const endTarget = preset.target.clone()
    const duration = 1200
    const startTime = performance.now()
    const ease = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    const step = (now: number) => {
      const raw = Math.min((now - startTime) / duration, 1)
      const t = ease(raw)
      camera.position.lerpVectors(startPos, endPos, t)
      controls.target.lerpVectors(startTarget, endTarget, t)
      controls.update()
      if (raw < 1) {
        requestAnimationFrame(step)
      } else {
        controls.enabled = true
        controls.autoRotate = preset === CAMERA_PRESETS.exterior
        setIsAnimating(false)
      }
    }
    requestAnimationFrame(step)
  }

  // React to tab changes from parent
  useEffect(() => {
    if (activeTab === 'exterior') animateCamera(CAMERA_PRESETS.exterior)
    if (activeTab === 'interior') animateCamera(CAMERA_PRESETS.interior)
  }, [activeTab])

  // Scene setup
  useEffect(() => {
    if (!mountRef.current) return
    const mount = mountRef.current
    const width = mount.clientWidth
    const height = mount.clientHeight

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#111111')
    scene.fog = new THREE.Fog('#111111', 15, 35)

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(5.5, 2.2, 7)
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    mount.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.minDistance = 1
    controls.maxDistance = 14
    controls.maxPolarAngle = Math.PI / 1.8
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.8
    controls.target.set(0, 0.3, 0)
    controlsRef.current = controls

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0)
    keyLight.position.set(6, 8, 6)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(2048, 2048)
    scene.add(keyLight)
    const fillLight = new THREE.DirectionalLight(0x88aaff, 0.6)
    fillLight.position.set(-6, 4, -4)
    scene.add(fillLight)
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.8)
    rimLight.position.set(0, 6, -8)
    scene.add(rimLight)

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshStandardMaterial({ color: '#1a1a1a', metalness: 0.4, roughness: 0.6 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -1.02
    floor.receiveShadow = true
    scene.add(floor)

    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 0.02),
      new THREE.MeshBasicMaterial({ color: '#E8001D', transparent: true, opacity: 0.6 })
    )
    strip.rotation.x = -Math.PI / 2
    strip.position.set(0, -1.01, 0)
    scene.add(strip)

    const car = new THREE.Group()
    carGroupRef.current = car
    scene.add(car)

    const bodyMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#F0F0ED'), metalness: 0.55, roughness: 0.25 })
    const blackMat = new THREE.MeshStandardMaterial({ color: '#0a0a0a', metalness: 0.3, roughness: 0.6 })
    const glassMat = new THREE.MeshStandardMaterial({ color: '#0d1f35', metalness: 0.05, roughness: 0.05, transparent: true, opacity: 0.75 })
    const chromeMat = new THREE.MeshStandardMaterial({ color: '#aaaaaa', metalness: 0.95, roughness: 0.05 })
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#0d0d0d', metalness: 0.1, roughness: 0.9 })
    const rimMat = new THREE.MeshStandardMaterial({ color: '#777777', metalness: 0.9, roughness: 0.15 })
    const redMat = new THREE.MeshStandardMaterial({ color: '#ff1100', emissive: '#ff0000', emissiveIntensity: 0.6 })
    const whiteMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffcc', emissiveIntensity: 0.5 })
    const drlMat = new THREE.MeshStandardMaterial({ color: '#E8001D', emissive: '#E8001D', emissiveIntensity: 1.0 })

    const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, name = '', rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat)
      m.position.set(x, y, z)
      m.rotation.set(rx, ry, rz)
      m.castShadow = true
      m.name = name
      car.add(m)
      return m
    }

    add(new THREE.BoxGeometry(4.6, 0.52, 1.96), bodyMat, 0, 0, 0, 'body')
    add(new THREE.BoxGeometry(4.4, 0.28, 1.88), bodyMat, 0, 0.38, 0, 'body')
    const hood = add(new THREE.BoxGeometry(1.4, 0.1, 1.86), bodyMat, 1.5, 0.56, 0, 'body')
    hood.rotation.z = -0.07
    add(new THREE.BoxGeometry(1.35, 0.04, 0.06), bodyMat, 1.5, 0.62, 0, 'body')
      ;[1.35, -1.35].forEach(x => {
        ;[1.05, -1.05].forEach(z => {
          add(new THREE.CylinderGeometry(0.62, 0.62, 0.22, 32, 1, false, 0, Math.PI), blackMat, x, -0.18, z)
        })
      })
    add(new THREE.BoxGeometry(3.6, 0.14, 0.1), blackMat, 0, -0.28, 1.03)
    add(new THREE.BoxGeometry(3.6, 0.14, 0.1), blackMat, 0, -0.28, -1.03)
    add(new THREE.BoxGeometry(2.05, 0.78, 1.78), bodyMat, -0.05, 0.94, 0, 'cabin')
    add(new THREE.BoxGeometry(1.1, 0.08, 1.76), bodyMat, -0.95, 1.3, 0, 'cabin')
    const rearRoof = add(new THREE.BoxGeometry(0.9, 0.55, 1.76), bodyMat, -1.45, 1.0, 0, 'cabin')
    rearRoof.rotation.z = 0.55
    add(new THREE.BoxGeometry(1.6, 0.06, 1.76), bodyMat, -0.18, 1.34, 0, 'cabin')
    add(new THREE.BoxGeometry(1.55, 0.07, 1.72), blackMat, -0.18, 1.38, 0)
    add(new THREE.BoxGeometry(0.1, 0.7, 0.1), blackMat, 0.95, 0.88, 0.86)
    add(new THREE.BoxGeometry(0.1, 0.7, 0.1), blackMat, 0.95, 0.88, -0.86)
    add(new THREE.BoxGeometry(0.1, 0.75, 0.1), blackMat, -0.15, 0.9, 0.88)
    add(new THREE.BoxGeometry(0.1, 0.75, 0.1), blackMat, -0.15, 0.9, -0.88)
    const fw = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.7), glassMat)
    fw.position.set(0.88, 0.96, 0); fw.rotation.y = -Math.PI / 2; fw.rotation.z = -0.32; car.add(fw)
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.65), glassMat)
    rw.position.set(-1.1, 1.02, 0); rw.rotation.y = Math.PI / 2; rw.rotation.z = 0.52; car.add(rw)
    const swGeo = new THREE.PlaneGeometry(0.52, 0.42)
      ;[-0.52, 0.28].forEach(x => {
        const swL = new THREE.Mesh(swGeo, glassMat); swL.position.set(x, 1.0, 0.9); swL.rotation.y = Math.PI / 2; car.add(swL)
        const swR = new THREE.Mesh(swGeo, glassMat); swR.position.set(x, 1.0, -0.9); swR.rotation.y = -Math.PI / 2; car.add(swR)
      })
    const rqGeo = new THREE.PlaneGeometry(0.3, 0.32)
    const rqL = new THREE.Mesh(rqGeo, glassMat); rqL.position.set(-0.88, 0.98, 0.88); rqL.rotation.y = Math.PI / 2; rqL.rotation.z = 0.18; car.add(rqL)
    const rqR = new THREE.Mesh(rqGeo, glassMat); rqR.position.set(-0.88, 0.98, -0.88); rqR.rotation.y = -Math.PI / 2; rqR.rotation.z = -0.18; car.add(rqR)
    add(new THREE.BoxGeometry(0.08, 0.42, 1.82), bodyMat, 2.34, 0.22, 0, 'body')
    add(new THREE.BoxGeometry(0.06, 0.24, 1.55), blackMat, 2.36, 0.14, 0)
    for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.08, 0.02, 1.55), new THREE.MeshStandardMaterial({ color: '#333', metalness: 0.5, roughness: 0.5 }), 2.35, 0.04 + i * 0.07, 0)
    add(new THREE.BoxGeometry(0.14, 0.32, 1.92), blackMat, 2.36, -0.2, 0)
    add(new THREE.BoxGeometry(0.1, 0.1, 1.5), chromeMat, 2.38, -0.38, 0)
    add(new THREE.BoxGeometry(0.06, 0.055, 0.55), drlMat, 2.35, 0.48, 0.7)
    add(new THREE.BoxGeometry(0.06, 0.055, 0.55), drlMat, 2.35, 0.48, -0.7)
    add(new THREE.BoxGeometry(0.08, 0.16, 0.48), whiteMat, 2.35, 0.26, 0.72)
    add(new THREE.BoxGeometry(0.08, 0.16, 0.48), whiteMat, 2.35, 0.26, -0.72)
    add(new THREE.BoxGeometry(0.06, 0.18, 0.52), chromeMat, 2.37, 0.26, 0.72)
    add(new THREE.BoxGeometry(0.06, 0.18, 0.52), chromeMat, 2.37, 0.26, -0.72)
    add(new THREE.BoxGeometry(0.08, 0.55, 1.82), bodyMat, -2.34, 0.22, 0, 'body')
    add(new THREE.BoxGeometry(0.07, 0.07, 1.75), redMat, -2.36, 0.5, 0)
    add(new THREE.BoxGeometry(0.08, 0.22, 0.52), redMat, -2.36, 0.28, 0.72)
    add(new THREE.BoxGeometry(0.08, 0.22, 0.52), redMat, -2.36, 0.28, -0.72)
    add(new THREE.BoxGeometry(0.14, 0.3, 1.92), blackMat, -2.36, -0.2, 0)
    add(new THREE.BoxGeometry(0.1, 0.1, 1.4), chromeMat, -2.38, -0.38, 0)
    add(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 12), chromeMat, -2.38, -0.32, 0.48, '', Math.PI / 2)
    add(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 12), chromeMat, -2.38, -0.32, -0.48, '', Math.PI / 2)
    add(new THREE.BoxGeometry(0.26, 0.14, 0.09), bodyMat, 0.9, 0.68, 1.02, 'mirror')
    add(new THREE.BoxGeometry(0.26, 0.14, 0.09), bodyMat, 0.9, 0.68, -1.02, 'mirror')
    add(new THREE.BoxGeometry(0.24, 0.12, 0.04), glassMat, 0.9, 0.68, 1.07)
    add(new THREE.BoxGeometry(0.24, 0.12, 0.04), glassMat, 0.9, 0.68, -1.07)
      ;[0.28, -0.52].forEach(x => {
        add(new THREE.BoxGeometry(0.22, 0.055, 0.04), chromeMat, x, 0.38, 1.0)
        add(new THREE.BoxGeometry(0.22, 0.055, 0.04), chromeMat, x, 0.38, -1.0)
      })
    add(new THREE.BoxGeometry(1.4, 0.04, 0.04), blackMat, -0.18, 1.42, 0.82)
    add(new THREE.BoxGeometry(1.4, 0.04, 0.04), blackMat, -0.18, 1.42, -0.82)

    const wheelPositions: [number, number, number][] = [
      [1.35, -0.48, 1.06], [1.35, -0.48, -1.06],
      [-1.35, -0.48, 1.06], [-1.35, -0.48, -1.06],
    ]
    wheelPositions.forEach(([x, y, z]) => {
      const tyre = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.3, 48), wheelMat)
      tyre.position.set(x, y, z); tyre.rotation.x = Math.PI / 2; tyre.castShadow = true; car.add(tyre)
      const sidewall = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.06, 8, 48), new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.9 }))
      sidewall.position.set(x, y, z + (z > 0 ? 0.16 : -0.16)); sidewall.rotation.x = Math.PI / 2; car.add(sidewall)
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.28, 48), rimMat)
      rim.position.set(x, y, z); rim.rotation.x = Math.PI / 2; car.add(rim)
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 16), chromeMat)
      cap.position.set(x, y, z); cap.rotation.x = Math.PI / 2; car.add(cap)
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.05), rimMat)
        spoke.position.set(x + 0.18 * Math.cos(angle), y + 0.18 * Math.sin(angle), z)
        spoke.rotation.z = angle; spoke.rotation.x = Math.PI / 2; car.add(spoke)
      }
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 32), new THREE.MeshStandardMaterial({ color: '#555', metalness: 0.7, roughness: 0.4 }))
      disc.position.set(x, y, z); disc.rotation.x = Math.PI / 2; car.add(disc)
    })

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    const ro = new ResizeObserver(entries => {
      for (const entry of entries) {
        const w = entry.contentRect.width
        const h = entry.contentRect.height
        if (cameraRef.current) { cameraRef.current.aspect = w / h; cameraRef.current.updateProjectionMatrix() }
        renderer.setSize(w, h)
      }
    })
    ro.observe(mount)
    window.addEventListener('resize', () => {
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    })

    return () => {
      ro.disconnect()
      cancelAnimationFrame(frameRef.current)
      controls.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  // Color change reacts to prop
  useEffect(() => {
    if (!carGroupRef.current) return
    const newColor = new THREE.Color(color)
    carGroupRef.current.traverse(child => {
      if (child instanceof THREE.Mesh) {
        if (['body', 'cabin', 'mirror'].includes(child.name)) {
          ; (child.material as THREE.MeshStandardMaterial).color.set(newColor)
        }
      }
    })
  }, [color])

  const currentColor = CAR_COLORS.find(c => c.hex === color)

  return (
    <div className="flex-1 relative h-full w-full" style={{ background: '#111' }}>
      <div ref={mountRef} className="w-full h-full block" />

      {/* ── FLOATING TAB ── */}
      <div
        className="hidden lg:flex"
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(10,10,10,0.85)',
          backdropFilter: 'blur(16px)',
          border: '1px solid #2a2a2a',
          borderRadius: '14px',
          padding: '6px',
          flexDirection: 'column',
          gap: '10px',
          minWidth: '320px',
          boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
          zIndex: 10,
        }}
      >
        

        {/* Tab switcher */}
        <div style={{ display: 'flex', background: '#161616', borderRadius: '10px', padding: '4px', gap: '2px' }}>
          {(['color', 'exterior', 'interior'] as ViewTab[]).map(tab => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              disabled={isAnimating}
              style={{
                flex: 1,
                padding: '8px 0',
                border: 'none',
                borderRadius: '8px',
                cursor: isAnimating ? 'not-allowed' : 'pointer',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                transition: 'all 0.2s',
                background: activeTab === tab ? '#E8001D' : 'transparent',
                color: activeTab === tab ? '#fff' : '#555',
              }}
            >
              {tab === 'color' ? 'Colour' : tab === 'exterior' ? 'Exterior' : 'Interior'}
            </button>
          ))}
        </div>

        {/* Colour tab */}
        {activeTab === 'color' && (
          <div style={{ padding: '6px 8px 8px' }}>
            <p style={{
              color: '#555', fontSize: '10px', letterSpacing: '0.12em',
              textAlign: 'center', marginBottom: '10px', textTransform: 'uppercase',
            }}>
              {currentColor?.name}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
              {CAR_COLORS.map(c => (
                <button
                  key={c.id}
                  onClick={() => onColorChange(c.hex)}
                  title={c.name}
                  style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    backgroundColor: c.hex,
                    border: color === c.hex ? '2.5px solid #E8001D' : '2px solid #333',
                    cursor: 'pointer',
                    transform: color === c.hex ? 'scale(1.3)' : 'scale(1)',
                    transition: 'all 0.2s',
                    outline: color === c.hex ? '1px solid rgba(232,0,29,0.3)' : 'none',
                    outlineOffset: '2px',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'exterior' && (
          <div style={{ padding: '6px 10px 8px', textAlign: 'center' }}>
            <p style={{ color: '#555', fontSize: '11px', marginBottom: '4px' }}>Exterior view · drag to rotate · scroll to zoom</p>
            <p style={{ color: '#333', fontSize: '10px' }}>Auto-rotating — click to take control</p>
          </div>
        )}

        {activeTab === 'interior' && (
          <div style={{ padding: '6px 10px 8px', textAlign: 'center' }}>
            <p style={{ color: '#555', fontSize: '11px', marginBottom: '4px' }}>Interior view · drag to look around</p>
            <p style={{ color: '#333', fontSize: '10px' }}>Scroll to zoom · right-click to pan</p>
          </div>
        )}
      </div>

      {/* Camera animating indicator */}
      {isAnimating && (
        <div className="hidden lg:block"
        style={{
          position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)',
          background: 'rgba(10,10,10,0.7)', backdropFilter: 'blur(8px)',
          border: '1px solid #2a2a2a', borderRadius: '99px',
          padding: '6px 16px', color: '#555', fontSize: '11px',
          letterSpacing: '0.1em', zIndex: 10,
        }}>
          Moving camera...
        </div>
      )}
    </div>
  )
}