// ════════════════════════════════════════
// COMPONENT — RingViewer3D
// Viewer Three.js con React Three Fiber
// Aplica material PBR según customización
// Nota: coloca modelos .glb en /public/models/ para activar GLTF loading
// ════════════════════════════════════════
import { Component, Suspense, useRef, type ReactNode, type ErrorInfo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { useCustomizationStore } from '@/store/customizationStore'
import { MATERIALS } from '@/utils/catalog'
import * as THREE from 'three'

// ── Error boundary to isolate Canvas crashes ─────────────────────
class CanvasErrorBoundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false }
  static getDerivedStateFromError() { return { error: true } }
  componentDidCatch(e: Error, info: ErrorInfo) { console.warn('[RingViewer3D]', e, info) }
  render() {
    if (this.state.error) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-luxury-cream border border-luxury-border">
          <p className="text-xs text-luxury-muted font-body tracking-widest uppercase">Viewer no disponible</p>
        </div>
      )
    }
    return this.props.children
  }
}

// ── Procedural ring ───────────────────────────────────────────────
function TorusRing({ color, metalness, roughness }: {
  color: string; metalness: number; roughness: number
}) {
  return (
    <mesh>
      <torusGeometry args={[1, 0.28, 64, 128]} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        envMapIntensity={1.5}
      />
    </mesh>
  )
}

// ── Animated ring group ───────────────────────────────────────────
function RingModel({ color, metalness, roughness }: {
  color: string; metalness: number; roughness: number
}) {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((_state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.4
  })
  return (
    <group ref={groupRef}>
      <TorusRing color={color} metalness={metalness} roughness={roughness} />
    </group>
  )
}

// ── Simple matte floor ────────────────────────────────────────────
function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.4, 0]}>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color="#ece8e0" roughness={0.9} metalness={0} />
    </mesh>
  )
}

// ── Main exported component ───────────────────────────────────────
export function RingViewer3D() {
  const { material } = useCustomizationStore()
  const matDef = MATERIALS[material]

  return (
    <CanvasErrorBoundary>
      <div className="w-full h-full min-h-[340px] bg-luxury-cream border border-luxury-border overflow-hidden">
        <Canvas
          camera={{ position: [0, 0.5, 4.5], fov: 32 }}
          gl={{ antialias: true, alpha: false }}
          style={{ background: '#f9f6f1' }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 8, 5]} intensity={1.5} />
          <pointLight position={[-4, 2, -4]} intensity={0.8} color="#C9A84C" />
          <pointLight position={[4, -1, 4]} intensity={0.4} color="#ffffff" />

          <Suspense fallback={null}>
            <Environment preset="studio" />
          </Suspense>

          {matDef && (
            <RingModel
              color={matDef.color}
              metalness={matDef.metalness}
              roughness={matDef.roughness}
            />
          )}

          <Floor />

          <OrbitControls
            enablePan={false}
            enableZoom
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.8}
            minDistance={2.5}
            maxDistance={8}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  )
}
