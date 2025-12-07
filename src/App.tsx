import { useState } from 'react'
import { MathJaxContext } from 'better-react-mathjax'
import './App.css'
import { Example } from './components/Example/Example'
import { SimpleSeriesCircuit } from './components/Circuit/SimpleSeriesCircuit'
import { Button } from './components/ui/button'
import { CircuitAnalysisPanel } from './components/Circuit/Analysis/CircuitAnalysisPanel'

function App() {
  const [view, setView] = useState<'circuit' | 'components'>('circuit')

  const config = {
    loader: { load: ['input/tex', 'output/chtml'] },
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']]
    }
  }

  const dummyCircuitState = {
    hasSwitch: true,
    switchClosed: true,
    batteryVoltage: 9, // Volts
    totalResistance: 330, // Ohms
    ledForwardVoltage: 2.1, // Volts
    current: 0.0209, // Amps (20.9 mA)
    voltageAcrossResistor: 6.9, // Volts
    voltageAcrossLED: 2.1, // Volts
    powerResistor: 0.144, // Watts
    powerLED: 0.0439, // Watts
    powerBattery: 0.188, // Watts
  }


  return (
    <MathJaxContext config={config}>
      <div className="h-screen bg-background flex flex-col">
        {/* <div className="p-4 bg-card text-foreground flex items-center gap-4 border-b border-border">
          <Button
            onClick={() => setView('circuit')}
            variant={view === 'circuit' ? 'default' : 'outline'}
          >
            Circuit Simulator
          </Button>
          <Button
            onClick={() => setView('components')}
            variant={view === 'components' ? 'default' : 'outline'}
          >
            Component Library
          </Button>
        </div> */}

        {view === 'circuit' ? <div className='flex flex-1 h-full'><SimpleSeriesCircuit /><CircuitAnalysisPanel circuitState={dummyCircuitState} /></div> : <Example />}
      </div>
    </MathJaxContext>
  )
}

export default App
