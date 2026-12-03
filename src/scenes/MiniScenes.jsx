import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

export function MiniTorus({ color = '#7c6cff' }) {
  return (
    <Canvas camera={{ position: [0, 0, 4] }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={2} color={color} />
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={0.8}>
        <mesh>
          <torusKnotGeometry args={[0.8, 0.25, 128, 24]} />
          <meshStandardMaterial
            color={color}
            wireframe
            emissive={color}
            emissiveIntensity={0.4}
          />
        </mesh>
      </Float>
    </Canvas>
  )
}

export function MiniCrystal({ color = '#00e5c0' }) {
  return (
    <Canvas camera={{ position: [0, 0, 4] }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={2} color={color} />
      <Float speed={2} rotationIntensity={2} floatIntensity={0.8}>
        <mesh>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            roughness={0.15}
            metalness={0.85}
            flatShading
          />
        </mesh>
      </Float>
    </Canvas>
  )
}

export function MiniRings({ color = '#ff5c8a' }) {
  return (
    <Canvas camera={{ position: [0, 0, 4] }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.5} />
      <RingsGroup color={color} />
    </Canvas>
  )
}

function RingsGroup({ color }) {
  const g = useRef()
  useFrame((state, delta) => {
    if (!g.current) return
    g.current.rotation.x += delta * 0.3
    g.current.rotation.y += delta * 0.4
  })
  return (
    <group ref={g}>
      {[0.9, 1.2, 1.5].map((r, i) => (
        <mesh key={r} rotation={[i * 0.6, i * 0.4, 0]}>
          <torusGeometry args={[r, 0.03, 8, 64]} />
          <meshBasicMaterial color={color} transparent opacity={0.7 - i * 0.15} />
        </mesh>
      ))}
    </group>
  )
}

export function CertGlobe() {
  return (
    <Canvas camera={{ position: [0, 0, 3.2] }} dpr={[1, 1.5]}>
      <GlobeWire />
    </Canvas>
  )
}

function GlobeWire() {
  const g = useRef()
  const dots = useMemo(() => {
    const arr = []
    const n = 40
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      arr.push([
        Math.cos(theta) * Math.sin(phi),
        Math.sin(theta) * Math.sin(phi),
        Math.cos(phi),
      ])
    }
    return arr
  }, [])

  useFrame((state, delta) => {
    if (g.current) g.current.rotation.y += delta * 0.4
  })

  return (
    <group ref={g}>
      <mesh>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#7c6cff" wireframe transparent opacity={0.2} />
      </mesh>
      {dots.map((d, i) => (
        <mesh key={i} position={[d[0] * 1.05, d[1] * 1.05, d[2] * 1.05]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#00e5c0' : '#7c6cff'} />
        </mesh>
      ))}
    </group>
  )
}
