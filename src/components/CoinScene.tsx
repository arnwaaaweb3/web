'use client'

import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

// ─── Geometric Node Constellation ──────────────────────────────────────────────
// Signature element: clean node-edge mesh — tech-enterprise, no space kitsch.
// One single component generates and positions both lines and nodes.
function NodeConstellation({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null)
  const linesRef = useRef<THREE.LineSegments>(null)
  const nodesRef = useRef<THREE.InstancedMesh>(null)

  // Generate once, use for both nodes and edges
  const { nodePositions, linePositions, nodeCount } = useMemo(() => {
    const NODE_COUNT = 38
    const nodes: THREE.Vector3[] = []
    const spread = 16

    for (let i = 0; i < NODE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 4 + Math.random() * spread
      nodes.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi) * 0.7
        )
      )
    }

    const edges: [number, number][] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 7.5) {
          edges.push([i, j])
        }
      }
    }

    const positions = new Float32Array(edges.length * 6)
    edges.forEach(([a, b], idx) => {
      positions[idx * 6 + 0] = nodes[a].x
      positions[idx * 6 + 1] = nodes[a].y
      positions[idx * 6 + 2] = nodes[a].z
      positions[idx * 6 + 3] = nodes[b].x
      positions[idx * 6 + 4] = nodes[b].y
      positions[idx * 6 + 5] = nodes[b].z
    })

    return { nodePositions: nodes, linePositions: positions, nodeCount: NODE_COUNT }
  }, [])

  // Apply instanced node positions once after mount
  useEffect(() => {
    if (!nodesRef.current) return
    const dummy = new THREE.Object3D()
    nodePositions.forEach((pos, i) => {
      dummy.position.copy(pos)
      dummy.updateMatrix()
      nodesRef.current!.setMatrixAt(i, dummy.matrix)
    })
    nodesRef.current.instanceMatrix.needsUpdate = true
  }, [nodePositions])

  useFrame(({ clock }: { clock: { getElapsedTime: () => number } }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()

    const mx = mouse.current?.x ?? 0.5
    const my = mouse.current?.y ?? 0.5

    groupRef.current.rotation.x += ((my - 0.5) * 0.35 - groupRef.current.rotation.x) * 0.015
    groupRef.current.rotation.y += ((mx - 0.5) * 0.5 - groupRef.current.rotation.y) * 0.015
    groupRef.current.rotation.z = t * 0.015

    if (linesRef.current) {
      const mat = linesRef.current.material as THREE.LineBasicMaterial
      mat.opacity = 0.12 + Math.sin(t * 0.4) * 0.05
    }
  })

  const nodeColor = useMemo(() => new THREE.Color('#604cc3'), [])
  const lineColor = useMemo(() => new THREE.Color('#7d6dd4'), [])

  return (
    <group ref={groupRef}>
      {/* Edge lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={lineColor} transparent opacity={0.12} depthWrite={false} />
      </lineSegments>

      {/* Node spheres */}
      <instancedMesh ref={nodesRef} args={[undefined, undefined, nodeCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial
          color={nodeColor}
          emissive={nodeColor}
          emissiveIntensity={0.7}
          roughness={0}
          metalness={0.5}
        />
      </instancedMesh>
    </group>
  )
}

// ─── Crystalline Coin Core ────────────────────────────────────────────────────
// Central hero object: morphing icosahedron with orbital rings.
// Smooth, matte/glossy, premium feel — no space kitsch.
function CoinCore({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  useFrame(({ clock }: { clock: { getElapsedTime: () => number } }) => {
    if (!groupRef.current || !innerRef.current || !ring1Ref.current || !ring2Ref.current) return

    const mx = mouse.current?.x ?? 0.5
    const my = mouse.current?.y ?? 0.5
    const t = clock.getElapsedTime()

    groupRef.current.rotation.x += (my * 0.3 - groupRef.current.rotation.x) * 0.04
    groupRef.current.rotation.y += (mx * 0.5 - groupRef.current.rotation.y) * 0.04
    groupRef.current.rotation.z = t * 0.08

    const pulse = Math.sin(t * 1.5) * 0.06 + 1
    innerRef.current.scale.setScalar(pulse)

    ring1Ref.current.rotation.z = t * 0.35
    ring1Ref.current.rotation.x = Math.sin(t * 0.5) * 0.4 + Math.PI / 3
    ring2Ref.current.rotation.z = -t * 0.25
    ring2Ref.current.rotation.y = Math.cos(t * 0.4) * 0.3 + Math.PI / 4
  })

  return (
    <group ref={groupRef}>
      {/* Outer wireframe icosahedron — energy field */}
      <mesh>
        <icosahedronGeometry args={[2.4, 1]} />
        <meshStandardMaterial
          color="#604cc3"
          wireframe
          transparent
          opacity={0.35}
          emissive="#604cc3"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Inner morphing icosahedron */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <MeshDistortMaterial
          color="#7d6dd4"
          distort={0.25}
          speed={1.5}
          roughness={0.05}
          metalness={0.95}
          emissive="#604cc3"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Glowing orange core */}
      <mesh>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial
          color="#ff7f3e"
          emissive="#ff7f3e"
          emissiveIntensity={2.5}
          roughness={0}
          metalness={0}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Orbital ring 1 — orange */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.8, 0.018, 16, 120]} />
        <meshStandardMaterial
          color="#ff7f3e"
          emissive="#ff7f3e"
          emissiveIntensity={1.5}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Orbital ring 2 — purple */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[3.4, 0.012, 16, 120]} />
        <meshStandardMaterial
          color="#604cc3"
          emissive="#604cc3"
          emissiveIntensity={1}
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  )
}

// ─── Scene Lighting ───────────────────────────────────────────────────────────
function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color="#604cc3" />
      <pointLight position={[-10, -8, -10]} intensity={0.6} color="#ff7f3e" />
      <spotLight position={[0, 10, 5]} intensity={4} color="#ffffff" angle={0.4} penumbra={0.6} />
      <spotLight position={[-6, -4, -5]} intensity={2} color="#604cc3" angle={0.7} penumbra={1} />
    </>
  )
}

// ─── Subtle Ambient Particles ─────────────────────────────────────────────────
// Soft floating dots — muted purples/grays, very low opacity.
// NOT stars — they read as ambient depth, not space.
function SubtleParticles({ count = 350 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null)

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const purple = new THREE.Color('#604cc3')
    const orange = new THREE.Color('#ff7f3e')
    const muted = new THREE.Color('#8a8aaa')

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20

      const roll = Math.random()
      const accent = roll < 0.15 ? purple : roll < 0.28 ? orange : muted
      col[i * 3] = accent.r
      col[i * 3 + 1] = accent.g
      col[i * 3 + 2] = accent.b
    }
    return { positions: pos, colors: col }
  }, [count])

  useFrame(({ clock }: { clock: { getElapsedTime: () => number } }) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.012
    meshRef.current.rotation.x = clock.getElapsedTime() * 0.006
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors transparent opacity={0.45} sizeAttenuation />
    </points>
  )
}

// ─── Main Coin Scene ──────────────────────────────────────────────────────────
export default function CoinScene() {
  const mouseRef = useRef({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX / window.innerWidth
      mouseRef.current.y = e.clientY / window.innerHeight
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      dpr={[1, 1.5]}
    >
      <SceneLighting />
      <SubtleParticles count={350} />
      <NodeConstellation mouse={mouseRef} />
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
        <CoinCore mouse={mouseRef} />
      </Float>
    </Canvas>
  )
}
