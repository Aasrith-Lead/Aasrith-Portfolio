import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Icosahedron, TorusKnot, Sphere } from '@react-three/drei'
import * as THREE from 'three'

export default function HeroScene({ mouse }) {
  const group = useRef()

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y += delta * 0.05
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      mouse.current.y * 0.3,
      0.05
    )
  })

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.8} floatIntensity={1.5}>
        <HeroCore />
      </Float>
      <Float speed={1.4} rotationIntensity={1.2} floatIntensity={2}>
        <group position={[3.2, 1.2, -1]}>
          <Icosahedron args={[0.55, 0]}>
            <meshStandardMaterial
              color="#7c6cff"
              wireframe
              emissive="#7c6cff"
              emissiveIntensity={0.6}
            />
          </Icosahedron>
        </group>
      </Float>
      <Float speed={1.8} rotationIntensity={1} floatIntensity={1.8}>
        <group position={[-3.4, -1, -0.5]}>
          <TorusKnot args={[0.4, 0.12, 128, 16]}>
            <meshStandardMaterial
              color="#00e5c0"
              wireframe
              emissive="#00e5c0"
              emissiveIntensity={0.5}
            />
          </TorusKnot>
        </group>
      </Float>
      <Float speed={1.2} rotationIntensity={1.5} floatIntensity={2.2}>
        <group position={[2.6, -1.8, 0.5]}>
          <OctaWire />
        </group>
      </Float>
      <Float speed={1.6} rotationIntensity={1.1} floatIntensity={2}>
        <group position={[-2.8, 1.8, -1.5]}>
          <Icosahedron args={[0.35, 0]}>
            <meshStandardMaterial
              color="#ff5c8a"
              wireframe
              emissive="#ff5c8a"
              emissiveIntensity={0.6}
            />
          </Icosahedron>
        </group>
      </Float>
      <Rings />
    </group>
  )
}

function HeroCore() {
  const inner = useRef()
  const outer = useRef()

  useFrame((state, delta) => {
    if (inner.current) inner.current.rotation.y += delta * 0.4
    if (outer.current) {
      outer.current.rotation.y -= delta * 0.15
      outer.current.rotation.z += delta * 0.08
    }
  })

  return (
    <group>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#1a1230"
          emissive="#7c6cff"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.9}
          flatShading
        />
      </mesh>
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#7c6cff" wireframe transparent opacity={0.25} />
      </mesh>
      <pointLight intensity={3} color="#7c6cff" distance={6} />
    </group>
  )
}

function OctaWire() {
  const mesh = useRef()
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.5
      mesh.current.rotation.y += delta * 0.3
    }
  })
  return (
    <mesh ref={mesh}>
      <octahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial color="#ff5c8a" wireframe emissive="#ff5c8a" emissiveIntensity={0.5} />
    </mesh>
  )
}

function Rings() {
  const r1 = useRef()
  const r2 = useRef()
  useFrame((state, delta) => {
    if (r1.current) r1.current.rotation.z += delta * 0.2
    if (r2.current) r2.current.rotation.z -= delta * 0.15
  })
  return (
    <group>
      <mesh ref={r1} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[2.4, 0.008, 8, 100]} />
        <meshBasicMaterial color="#7c6cff" transparent opacity={0.5} />
      </mesh>
      <mesh ref={r2} rotation={[Math.PI / 1.8, -0.4, 0.5]}>
        <torusGeometry args={[2.9, 0.006, 8, 100]} />
        <meshBasicMaterial color="#00e5c0" transparent opacity={0.35} />
      </mesh>
    </group>
  )
}
