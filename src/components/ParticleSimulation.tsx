import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SimulationParams, Particle } from '../types'
import SolarSystem from './SolarSystem'

interface ParticleSimulationProps {
  params: SimulationParams
  isRunning: boolean
  onStatsUpdate: (stats: any) => void
}

const ParticleSimulation = ({ params, isRunning, onStatsUpdate }: ParticleSimulationProps) => {
  const particlesRef = useRef<Particle[]>([])
  const meshRef = useRef<THREE.Points>(null)
  const frameCount = useRef(0)

  const initializeParticles = () => {
    const particles: Particle[] = []
    for (let i = 0; i < params.particleCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI
      const distance = 80 + Math.random() * 40
      
      const x = distance * Math.sin(phi) * Math.cos(theta)
      const y = distance * Math.sin(phi) * Math.sin(theta)
      const z = distance * Math.cos(phi)
      
      const direction = new THREE.Vector3(-x, -y, -z).normalize()
      const speed = params.particleSpeed * (0.8 + Math.random() * 0.4)
      
      particles.push({
        id: i,
        position: [x, y, z],
        velocity: [
          direction.x * speed,
          direction.y * speed,
          direction.z * speed
        ],
        mass: params.particleMass * (0.5 + Math.random() * 1.5),
        charge: Math.random() > 0.5 ? 1 : -1,
        active: true,
        trail: []
      })
    }
    return particles
  }

  useEffect(() => {
    particlesRef.current = initializeParticles()
  }, [params.particleCount])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(params.particleCount * 3)
    const colors = new Float32Array(params.particleCount * 3)
    
    for (let i = 0; i < params.particleCount; i++) {
      positions[i * 3] = 0
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = 0
      
      const color = new THREE.Color()
      color.setHSL(Math.random() * 0.2 + 0.5, 1.0, 0.5)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }
    
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    
    return geo
  }, [params.particleCount])

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.3,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    })
  }, [])

  useFrame((_state, delta) => {
    if (!isRunning || !meshRef.current) return

    frameCount.current++
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array
    
    let activeCount = 0
    let deflectedCount = 0
    let capturedCount = 0
    let totalSpeed = 0

    particlesRef.current.forEach((particle, i) => {
      if (!particle.active) return

      const pos = new THREE.Vector3(...particle.position)
      const vel = new THREE.Vector3(...particle.velocity)
      
      const distanceFromSun = pos.length()
      
      if (distanceFromSun < 2) {
        particle.active = false
        capturedCount++
        return
      }
      
      if (distanceFromSun > 150) {
        particle.active = false
        return
      }

      const sunDirection = pos.clone().normalize()
      const solarWindForce = sunDirection.multiplyScalar(
        params.solarWindStrength * (100 / (distanceFromSun * distanceFromSun))
      )
      
      const magneticField = new THREE.Vector3(
        Math.sin(pos.x * 0.1) * params.magneticFieldStrength,
        Math.cos(pos.y * 0.1) * params.magneticFieldStrength,
        Math.sin(pos.z * 0.1) * params.magneticFieldStrength
      )
      
      const lorentzForce = vel.clone().cross(magneticField).multiplyScalar(particle.charge * 0.01)
      
      const gravityForce = sunDirection.clone().multiplyScalar(
        -0.5 / (distanceFromSun * distanceFromSun)
      )

      vel.add(solarWindForce.multiplyScalar(delta * params.timeScale))
      vel.add(lorentzForce.multiplyScalar(delta * params.timeScale))
      vel.add(gravityForce.multiplyScalar(delta * params.timeScale))
      
      vel.multiplyScalar(0.999)

      pos.add(vel.clone().multiplyScalar(delta * params.timeScale * 10))

      particle.position = [pos.x, pos.y, pos.z]
      particle.velocity = [vel.x, vel.y, vel.z]

      positions[i * 3] = pos.x
      positions[i * 3 + 1] = pos.y
      positions[i * 3 + 2] = pos.z

      if (params.showTrails && frameCount.current % 3 === 0) {
        particle.trail.push([pos.x, pos.y, pos.z])
        if (particle.trail.length > 50) {
          particle.trail.shift()
        }
      }

      activeCount++
      totalSpeed += vel.length()
      
      if (vel.length() > params.particleSpeed * 1.5) {
        deflectedCount++
      }
    })

    meshRef.current.geometry.attributes.position.needsUpdate = true

    if (frameCount.current % 30 === 0) {
      onStatsUpdate({
        activeParticles: activeCount,
        deflectedParticles: deflectedCount,
        capturedParticles: capturedCount,
        averageSpeed: activeCount > 0 ? totalSpeed / activeCount : 0
      })
    }

    if (activeCount < params.particleCount * 0.1) {
      particlesRef.current = initializeParticles()
    }
  })

  return (
    <group>
      <points ref={meshRef} geometry={geometry} material={material} />
      {params.showPlanets && <SolarSystem />}
      {params.showHeliopause && (
        <mesh>
          <sphereGeometry args={[120, 32, 32]} />
          <meshBasicMaterial 
            color="#4488ff" 
            transparent 
            opacity={0.05} 
            wireframe 
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  )
}

export default ParticleSimulation
