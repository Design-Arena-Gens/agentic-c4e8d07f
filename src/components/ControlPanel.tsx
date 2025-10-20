import { SimulationParams } from '../types'

interface ControlPanelProps {
  params: SimulationParams
  setParams: (params: SimulationParams) => void
  isRunning: boolean
  setIsRunning: (running: boolean) => void
}

const ControlPanel = ({ params, setParams, isRunning, setIsRunning }: ControlPanelProps) => {
  const handleChange = (key: keyof SimulationParams, value: any) => {
    setParams({ ...params, [key]: value })
  }

  const exportData = () => {
    const data = {
      timestamp: new Date().toISOString(),
      parameters: params,
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `simulation-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      left: '20px',
      background: 'rgba(0, 0, 0, 0.8)',
      padding: '20px',
      borderRadius: '10px',
      color: '#fff',
      fontFamily: 'monospace',
      fontSize: '12px',
      maxWidth: '300px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      zIndex: 1000,
    }}>
      <h2 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#4A90E2' }}>
        Simulation Controls
      </h2>
      
      <div style={{ marginBottom: '15px' }}>
        <button
          onClick={() => setIsRunning(!isRunning)}
          style={{
            width: '100%',
            padding: '10px',
            background: isRunning ? '#E27B58' : '#4A90E2',
            border: 'none',
            borderRadius: '5px',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
          }}
        >
          {isRunning ? 'PAUSE' : 'RESUME'}
        </button>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          Particle Count: {params.particleCount}
        </label>
        <input
          type="range"
          min="100"
          max="10000"
          step="100"
          value={params.particleCount}
          onChange={(e) => handleChange('particleCount', parseInt(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          Particle Speed: {params.particleSpeed.toFixed(2)}
        </label>
        <input
          type="range"
          min="0.1"
          max="2.0"
          step="0.1"
          value={params.particleSpeed}
          onChange={(e) => handleChange('particleSpeed', parseFloat(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          Solar Wind: {params.solarWindStrength.toFixed(2)}
        </label>
        <input
          type="range"
          min="0"
          max="1.0"
          step="0.05"
          value={params.solarWindStrength}
          onChange={(e) => handleChange('solarWindStrength', parseFloat(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          Magnetic Field: {params.magneticFieldStrength.toFixed(2)}
        </label>
        <input
          type="range"
          min="0"
          max="1.0"
          step="0.05"
          value={params.magneticFieldStrength}
          onChange={(e) => handleChange('magneticFieldStrength', parseFloat(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          Time Scale: {params.timeScale.toFixed(1)}x
        </label>
        <input
          type="range"
          min="0.1"
          max="5.0"
          step="0.1"
          value={params.timeScale}
          onChange={(e) => handleChange('timeScale', parseFloat(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={params.showPlanets}
            onChange={(e) => handleChange('showPlanets', e.target.checked)}
            style={{ marginRight: '8px' }}
          />
          Show Planets
        </label>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={params.showHeliopause}
            onChange={(e) => handleChange('showHeliopause', e.target.checked)}
            style={{ marginRight: '8px' }}
          />
          Show Heliopause
        </label>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={params.showTrails}
            onChange={(e) => handleChange('showTrails', e.target.checked)}
            style={{ marginRight: '8px' }}
          />
          Show Trails
        </label>
      </div>

      <button
        onClick={exportData}
        style={{
          width: '100%',
          padding: '8px',
          background: '#2ECC71',
          border: 'none',
          borderRadius: '5px',
          color: '#fff',
          cursor: 'pointer',
          fontSize: '12px',
          marginTop: '10px',
        }}
      >
        Export Data
      </button>
    </div>
  )
}

export default ControlPanel
