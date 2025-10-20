export interface SimulationParams {
  particleCount: number
  particleSpeed: number
  particleMass: number
  solarWindStrength: number
  magneticFieldStrength: number
  showTrails: boolean
  showPlanets: boolean
  showHeliopause: boolean
  timeScale: number
}

export interface Particle {
  id: number
  position: [number, number, number]
  velocity: [number, number, number]
  mass: number
  charge: number
  active: boolean
  trail: [number, number, number][]
}

export interface SimulationStats {
  activeParticles: number
  deflectedParticles: number
  capturedParticles: number
  averageSpeed: number
}
