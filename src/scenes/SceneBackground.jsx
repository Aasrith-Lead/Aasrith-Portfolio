import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function SceneBackground({ mouse }) {
  const particles = useRef()
  const stars = useRef()

  const particleCount = 2500
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const c1 = new THREE.Color('#7c6cff')
    const c2 = new THREE.Color('#00e5c0')
    const c3 = new THREE.Color('#ff5c8a')
    for (let i = 0; i < particleCount; i++) {
      const r = 6 + Math.random() * 14
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      const mix = Math.random()
      const c = mix < 0.5 ? c1 : mix < 0.85 ? c2 : c3
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    return [positions, colors]
  }, [])

  useFrame((state, delta) => {
    if (particles.current) {
      particles.current.rotation.y += delta * 0.02
      particles.current.rotation.x = mouse.current.y * 0.1
    }
    if (stars.current) {
      stars.current.rotation.y -= delta * 0.01
    }
  })

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#7c6cff" />
      <pointLight position={[-10, -5, -10]} intensity={0.6} color="#00e5c0" />
      <points ref={particles}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <MouseLight mouse={mouse} />
    </>
  )
}

function MouseLight({ mouse }) {
  const light = useRef()
  useFrame(() => {
    if (light.current) {
      light.current.position.x += (mouse.current.x * 8 - light.current.position.x) * 0.05
      light.current.position.y += (mouse.current.y * 8 - light.current.position.y) * 0.05
    }
  })
  return <pointLight ref={light} position={[0, 0, 4]} intensity={2} color="#ffffff" distance={12} />
}
