import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const AU = 10

const planets = [
  { name: 'Mercury', distance: 0.39 * AU, size: 0.38, color: '#8C7853', speed: 4.74 },
  { name: 'Venus', distance: 0.72 * AU, size: 0.95, color: '#FFC649', speed: 3.50 },
  { name: 'Earth', distance: 1.0 * AU, size: 1.0, color: '#4A90E2', speed: 2.98 },
  { name: 'Mars', distance: 1.52 * AU, size: 0.53, color: '#E27B58', speed: 2.41 },
  { name: 'Jupiter', distance: 5.2 * AU, size: 2.5, color: '#C88B3A', speed: 1.31 },
  { name: 'Saturn', distance: 9.54 * AU, size: 2.0, color: '#FAD5A5', speed: 0.97 },
  { name: 'Uranus', distance: 19.19 * AU, size: 1.5, color: '#4FD0E7', speed: 0.68 },
  { name: 'Neptune', distance: 30.07 * AU, size: 1.5, color: '#4166F5', speed: 0.54 },
]

const SolarSystem = () => {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    
    groupRef.current.children.forEach((child, i) => {
      if (i === 0) return
      const planet = planets[i - 1]
      const angle = state.clock.elapsedTime * planet.speed * 0.1
      child.position.x = Math.cos(angle) * planet.distance
      child.position.z = Math.sin(angle) * planet.distance
    })
  })

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshStandardMaterial 
          emissive="#FDB813" 
          emissiveIntensity={1}
          color="#FDB813"
        />
      </mesh>
      
      {planets.map((planet) => (
        <group key={planet.name}>
          <mesh>
            <torusGeometry args={[planet.distance, 0.02, 2, 100]} />
            <meshBasicMaterial color="#333333" transparent opacity={0.2} />
          </mesh>
          
          <mesh position={[planet.distance, 0, 0]}>
            <sphereGeometry args={[planet.size * 0.5, 16, 16]} />
            <meshStandardMaterial color={planet.color} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default SolarSystem
