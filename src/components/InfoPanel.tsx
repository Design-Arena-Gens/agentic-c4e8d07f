import { SimulationParams } from '../types'

interface InfoPanelProps {
  stats: {
    activeParticles: number
    deflectedParticles: number
    capturedParticles: number
    averageSpeed: number
  }
  params: SimulationParams
}

const InfoPanel = ({ stats }: InfoPanelProps) => {
  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      right: '20px',
      background: 'rgba(0, 0, 0, 0.8)',
      padding: '20px',
      borderRadius: '10px',
      color: '#fff',
      fontFamily: 'monospace',
      fontSize: '12px',
      minWidth: '250px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      zIndex: 1000,
    }}>
      <h2 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#4A90E2' }}>
        Simulation Statistics
      </h2>
      
      <div style={{ marginBottom: '10px' }}>
        <div style={{ color: '#888', marginBottom: '3px' }}>Active Particles</div>
        <div style={{ fontSize: '18px', color: '#4A90E2' }}>{stats.activeParticles}</div>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <div style={{ color: '#888', marginBottom: '3px' }}>Deflected</div>
        <div style={{ fontSize: '18px', color: '#E27B58' }}>{stats.deflectedParticles}</div>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <div style={{ color: '#888', marginBottom: '3px' }}>Captured</div>
        <div style={{ fontSize: '18px', color: '#E74C3C' }}>{stats.capturedParticles}</div>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <div style={{ color: '#888', marginBottom: '3px' }}>Avg Speed</div>
        <div style={{ fontSize: '18px', color: '#2ECC71' }}>
          {stats.averageSpeed.toFixed(3)} AU/s
        </div>
      </div>

      <div style={{ 
        marginTop: '20px', 
        paddingTop: '15px', 
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        fontSize: '11px',
        color: '#666'
      }}>
        <div style={{ marginBottom: '8px' }}>
          <strong style={{ color: '#888' }}>About this simulation:</strong>
        </div>
        <div style={{ lineHeight: '1.6' }}>
          This research-grade simulation models interstellar particles entering our solar system.
          It accounts for:
        </div>
        <ul style={{ margin: '8px 0', paddingLeft: '20px', lineHeight: '1.6' }}>
          <li>Solar wind pressure</li>
          <li>Magnetic field deflection</li>
          <li>Gravitational effects</li>
          <li>Particle charge interactions</li>
          <li>Heliopause boundary</li>
        </ul>
        <div style={{ marginTop: '10px', fontSize: '10px', color: '#555' }}>
          Use mouse to rotate, scroll to zoom, right-click to pan
        </div>
      </div>
    </div>
  )
}

export default InfoPanel
