import { useState } from 'react'
import { MathJaxContext } from 'better-react-mathjax'
import './App.css'
import { Example } from './components/Example/Example'
import { SimpleSeriesCircuit } from './components/Circuit/SimpleSeriesCircuit'
import { ThemeSwitcher } from './components/ThemeSwitcher/ThemeSwitcher'
import { Button } from './components/ui/button'

function App() {
  const [view, setView] = useState<'circuit' | 'components'>('circuit')

  const config = {
    loader: { load: ['input/tex', 'output/chtml'] },
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']]
    }
  }

  return (
    <MathJaxContext config={config}>
      <div className="min-h-screen bg-background">
        <div className="p-4 bg-card text-foreground flex items-center gap-4 border-b border-border">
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
          <div className="ml-auto">
            <ThemeSwitcher />
          </div>
        </div>

        {view === 'circuit' ? <SimpleSeriesCircuit /> : <Example />}
      </div>
    </MathJaxContext>
  )
}

export default App
