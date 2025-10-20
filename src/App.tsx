import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import ParticleSimulation from './components/ParticleSimulation'
import ControlPanel from './components/ControlPanel'
import InfoPanel from './components/InfoPanel'
import { SimulationParams } from './types'

function App() {
  const [params, setParams] = useState<SimulationParams>({
    particleCount: 5000,
    particleSpeed: 0.5,
    particleMass: 1.0,
    solarWindStrength: 0.3,
    magneticFieldStrength: 0.2,
    showTrails: true,
    showPlanets: true,
    showHeliopause: true,
    timeScale: 1.0,
  })

  const [isRunning, setIsRunning] = useState(true)
  const [stats, setStats] = useState({
    activeParticles: 0,
    deflectedParticles: 0,
    capturedParticles: 0,
    averageSpeed: 0,
  })

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <Canvas camera={{ position: [0, 50, 100], fov: 60 }}>
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 0, 0]} intensity={2} color="#FDB813" />
        <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <ParticleSimulation 
          params={params} 
          isRunning={isRunning}
          onStatsUpdate={setStats}
        />
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={20}
          maxDistance={300}
        />
      </Canvas>
      
      <ControlPanel 
        params={params}
        setParams={setParams}
        isRunning={isRunning}
        setIsRunning={setIsRunning}
      />
      
      <InfoPanel stats={stats} params={params} />
    </div>
  )
}

export default App
