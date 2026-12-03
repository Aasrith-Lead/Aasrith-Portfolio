import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const NODES = [
  { pos: [-3, 1.5, 0], label: 'AWS', color: '#ff9900' },
  { pos: [-1, 2.2, -1], label: 'Azure', color: '#0089ff' },
  { pos: [1.5, 1.8, 0.5], label: 'AI', color: '#00e5c0' },
  { pos: [3, 1, -0.5], label: 'Python', color: '#ffd43b' },
  { pos: [2, -0.5, 1], label: 'Java', color: '#ff5c8a' },
  { pos: [0, -1.2, -0.5], label: 'C', color: '#7c6cff' },
  { pos: [-2, -0.8, 0.8], label: 'ML', color: '#a78bfa' },
  { pos: [-3.5, 0, -1], label: 'Cloud', color: '#38bdf8' },
]

const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0],
  [0, 2], [2, 4], [1, 6], [3, 5], [0, 6], [2, 5],
]

export default function SkillConstellation() {
  const group = useRef()
  const linesRef = useRef()

  const lineGeometry = useMemo(() => {
    const positions = new Float32Array(EDGES.length * 6)
    EDGES.forEach(([a, b], i) => {
      positions.set(NODES[a].pos, i * 6)
      positions.set(NODES[b].pos, i * 6 + 3)
    })
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [])

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12
    }
  })

  return (
    <group ref={group} position={[0, 0, 0]}>
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#7c6cff" transparent opacity={0.25} />
      </lineSegments>
      {NODES.map((node, i) => (
        <ConstellationNode key={i} node={node} index={i} />
      ))}
    </group>
  )
}

function ConstellationNode({ node, index }) {
  const mesh = useRef()
  useFrame((state) => {
    if (mesh.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.5 + index) * 0.25
      mesh.current.scale.setScalar(s)
    }
  })
  return (
    <group position={node.pos}>
      <mesh ref={mesh}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial color={node.color} />
      </mesh>
      <pointLight intensity={0.6} color={node.color} distance={1.5} />
      <mesh>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshBasicMaterial color={node.color} transparent opacity={0.15} />
      </mesh>
    </group>
  )
}
