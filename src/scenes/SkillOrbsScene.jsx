import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

const SKILLS = [
  { name: 'Python', color: '#ffd43b', angle: 0 },
  { name: 'Java', color: '#ff5c8a', angle: Math.PI / 4 },
  { name: 'C', color: '#7c6cff', angle: Math.PI / 2 },
  { name: 'AWS', color: '#ff9900', angle: (3 * Math.PI) / 4 },
  { name: 'Azure AI', color: '#0089ff', angle: Math.PI },
  { name: 'ML', color: '#00e5c0', angle: (5 * Math.PI) / 4 },
  { name: 'GenAI', color: '#a78bfa', angle: (3 * Math.PI) / 2 },
  { name: 'Marketing', color: '#38bdf8', angle: (7 * Math.PI) / 4 },
]

export default function SkillOrbsScene() {
  const group = useRef()
  const [hovered, setHovered] = useState(null)

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.15
    if (hovered !== null) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        hoveredAngle(hovered) + Math.PI / 2,
        0.05
      )
    }
  })

  const hoveredAngle = (i) => SKILLS[i].angle

  return (
    <group ref={group}>
      {SKILLS.map((skill, i) => (
        <Orb
          key={skill.name}
          skill={skill}
          hovered={hovered === i}
          onHover={(v) => setHovered(v ? i : null)}
        />
      ))}
    </group>
  )
}

function Orb({ skill, hovered, onHover }) {
  const ref = useRef()
  const R = 2.4
  const x = Math.cos(skill.angle) * R
  const z = Math.sin(skill.angle) * R

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.position.y = Math.sin(t * 1.2 + skill.angle * 2) * 0.3
    const target = hovered ? 1.5 : 1
    ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.1)
  })

  return (
    <group position={[x, 0, z]}>
      <mesh
        ref={ref}
        onPointerOver={(e) => { e.stopPropagation(); onHover(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { onHover(false); document.body.style.cursor = 'default' }}
      >
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={hovered ? 1.2 : 0.4}
          roughness={0.3}
          metalness={0.6}
        />
      </mesh>
      <pointLight intensity={hovered ? 1.5 : 0.5} color={skill.color} distance={2} />
      <Text
        position={[0, -0.6, 0]}
        fontSize={0.22}
        color={skill.color}
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
    </group>
  )
}
