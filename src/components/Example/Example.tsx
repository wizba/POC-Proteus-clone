import { useState, useEffect } from 'react'
import { MathJax } from 'better-react-mathjax'
import styles from './Example.module.css'
import { DynamicSVG, InlineResistor, InlineLED } from './DynamicSVG'

// Direct SVG imports - Breadboard
import resistorBreadboard from '@fritzing/breadboard/resistor_breadboard.svg'
import ledBreadboard from '@fritzing/breadboard/led_breadboard.svg'
import capacitorBreadboard from '@fritzing/breadboard/capacitor_breadboard.svg'
import batteryBreadboard from '@fritzing/breadboard/battery_breadboard.svg'
import pushbuttonBreadboard from '@fritzing/breadboard/pushbutton_breadboard.svg'
import switchBreadboard from '@fritzing/breadboard/switch_breadboard.svg'
import potentiometerBreadboard from '@fritzing/breadboard/potentiometer_breadboard.svg'

// Direct SVG imports - Schematic
import resistorSchematic from '@fritzing/schematic/resistor_schematic.svg'
import ledSchematic from '@fritzing/schematic/led_schematic.svg'
import capacitorSchematic from '@fritzing/schematic/capacitor_schematic.svg'
import groundSchematic from '@fritzing/schematic/ground_schematic.svg'
import diodeSchematic from '@fritzing/schematic/diode_schematic.svg'

// FZP metadata files
import resistorFzp from '@fritzing/metadata/resistor.fzp?url'

interface FzpData {
  title: string
  description: string
  breadboardSvg?: string
  schematicSvg?: string
}

export function Example() {
  const [view, setView] = useState<'breadboard' | 'schematic'>('breadboard')
  const [showFzpComparison, setShowFzpComparison] = useState(false)
  const [showDynamic, setShowDynamic] = useState(false)
  const [fzpData, setFzpData] = useState<FzpData | null>(null)
  const [ledColor, setLedColor] = useState('#FF0000')
  const [ledSize, setLedSize] = useState(80)
  const [resistorValue, setResistorValue] = useState(220)
  const [resistorSize, setResistorSize] = useState(200)

  const parseFzp = async (fzpUrl: string): Promise<FzpData> => {
    const response = await fetch(fzpUrl)
    const xmlText = await response.text()
    const parser = new DOMParser()
    const xml = parser.parseFromString(xmlText, 'text/xml')

    const title = xml.querySelector('title')?.textContent || 'Unknown'
    const description = xml.querySelector('description')?.textContent || 'No description'
   

    return { title, description }
  }

  useEffect(() => {
    if (showFzpComparison) {
      parseFzp(resistorFzp).then(setFzpData)
    }
  }, [showFzpComparison])

  return (
    <div className={styles.container}>
      <h2>Fritzing Components Library</h2>

      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button onClick={() => setView('breadboard')}>
          Breadboard View
        </button>
        <button onClick={() => setView('schematic')}>
          Schematic View
        </button>
        <button onClick={() => setShowFzpComparison(!showFzpComparison)}>
          {showFzpComparison ? 'Hide' : 'Show'} .fzp Comparison
        </button>
        <button onClick={() => setShowDynamic(!showDynamic)}>
          {showDynamic ? 'Hide' : 'Show'} Dynamic Components
        </button>
      </div>

      {showFzpComparison && fzpData && (
        <div style={{ background: '#f0f0f0', padding: '1rem', marginBottom: '1rem', borderRadius: '4px' }}>
          <h3>.fzp File Data (Resistor)</h3>
          <p><strong>Title:</strong> {fzpData.title}</p>
          <p><strong>Description:</strong> {fzpData.description}</p>
          <p><strong>Breadboard SVG:</strong> {fzpData.breadboardSvg}</p>
          <p><strong>Schematic SVG:</strong> {fzpData.schematicSvg}</p>
          <p style={{ fontSize: '0.9em', color: '#666' }}>
            ℹ️ .fzp files are just XML metadata pointing to SVG files. For your circuit simulator, you can use SVGs directly!
          </p>
        </div>
      )}

      {showDynamic && (
        <div style={{ background: '#e8f5e9', padding: '1rem', marginBottom: '1rem', borderRadius: '4px' }}>
          <h3>Dynamic Components (Color & Size Control)</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginTop: '1rem' }}>
            <div>
              <h4>Custom Inline LED</h4>
              <InlineLED width={ledSize} height={ledSize * 1.5} color={ledColor} />
              <div style={{ marginTop: '1rem' }}>
                <label>Color: </label>
                <input
                  type="color"
                  value={ledColor}
                  onChange={(e) => setLedColor(e.target.value)}
                />
                <select
                  value={ledColor}
                  onChange={(e) => setLedColor(e.target.value)}
                  style={{ marginLeft: '0.5rem' }}
                >
                  <option value="#FF0000">Red</option>
                  <option value="#00FF00">Green</option>
                  <option value="#0000FF">Blue</option>
                  <option value="#FFFF00">Yellow</option>
                  <option value="#FFFFFF">White</option>
                </select>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <label>Size: {ledSize}px </label>
                <input
                  type="number"
                  min="40"
                  max="200"
                  value={ledSize}
                  onChange={(e) => setLedSize(Number(e.target.value))}
                  style={{ width: '80px', marginLeft: '0.5rem' }}
                />
              </div>
            </div>

            <div>
              <h4>Custom Inline Resistor</h4>
              <InlineResistor width={resistorSize} height={resistorSize * 0.3} resistorValue={resistorValue} />
              <div style={{ marginTop: '1rem' }}>
                <label>Resistance: </label>
                <input
                  type="number"
                  min="1"
                  max="10000000"
                  value={resistorValue}
                  onChange={(e) => setResistorValue(Number(e.target.value))}
                  style={{ width: '100px' }}
                />
                <span> Ω</span>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <label>Quick values: </label>
                <button onClick={() => setResistorValue(100)}>100Ω</button>
                <button onClick={() => setResistorValue(220)}>220Ω</button>
                <button onClick={() => setResistorValue(470)}>470Ω</button>
                <button onClick={() => setResistorValue(1000)}>1kΩ</button>
                <button onClick={() => setResistorValue(10000)}>10kΩ</button>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <label>Size: {resistorSize}px </label>
                <input
                  type="number"
                  min="100"
                  max="400"
                  value={resistorSize}
                  onChange={(e) => setResistorSize(Number(e.target.value))}
                  style={{ width: '80px', marginLeft: '0.5rem' }}
                />
              </div>
            </div>

            <DynamicSVG
              svgPath={ledBreadboard}
              width="100px"
              name="Scalable LED"
            />
          </div>
          <p style={{ fontSize: '0.9em', color: '#666', marginTop: '1rem' }}>
            ℹ️ Inline SVGs allow full control over colors, animations, and interactions. Perfect for circuit simulation!
          </p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem' }}>
        {view === 'breadboard' ? (
          <>
            <ComponentCard
              name="Resistor"
              image={resistorBreadboard}
              formula="$R = 220\\,\\Omega$"
              width="120px"
            />
            <ComponentCard
              name="LED"
              image={ledBreadboard}
              formula="$V_f = 2.0\\text{V}$"
              width="80px"
            />
            <ComponentCard
              name="Capacitor"
              image={capacitorBreadboard}
              formula="$C = 100\\text{nF}$"
              width="80px"
            />
            <ComponentCard
              name="Battery 9V"
              image={batteryBreadboard}
              formula="$V = 9\\text{V}$"
              width="100px"
            />
            <ComponentCard
              name="Push Button"
              image={pushbuttonBreadboard}
              formula="SPST"
              width="100px"
            />
            <ComponentCard
              name="Switch"
              image={switchBreadboard}
              formula="Toggle"
              width="100px"
            />
            <ComponentCard
              name="Potentiometer"
              image={potentiometerBreadboard}
              formula="$10k\\Omega$"
              width="100px"
            />
          </>
        ) : (
          <>
            <ComponentCard
              name="Resistor"
              image={resistorSchematic}
              formula="$R = 220\\,\\Omega$"
              width="120px"
            />
            <ComponentCard
              name="LED"
              image={ledSchematic}
              formula="$V_f = 2.0\\text{V}$"
              width="60px"
            />
            <ComponentCard
              name="Capacitor"
              image={capacitorSchematic}
              formula="$C = 100\\text{nF}$"
              width="60px"
            />
            <ComponentCard
              name="Diode"
              image={diodeSchematic}
              formula="1N4148"
              width="80px"
            />
            <ComponentCard
              name="Ground"
              image={groundSchematic}
              formula="GND"
              width="60px"
            />
          </>
        )}
      </div>

      <div style={{ marginTop: '2rem', borderTop: '1px solid #ccc', paddingTop: '2rem' }}>
        <h3>Circuit Calculation Example (Kirchhoff's Laws)</h3>
        <MathJax>{"$$\\text{Ohm's Law: } V = IR$$"}</MathJax>
        <MathJax>{"$$I = \\frac{V}{R} = \\frac{9\\text{V}}{220\\,\\Omega} = 40.9\\text{mA}$$"}</MathJax>
        <MathJax>{"$$\\text{Power: } P = I^2R = (0.0409)^2 \\times 220 = 0.368\\text{W}$$"}</MathJax>
        <MathJax>{"$$\\text{KVL: } \\sum V = 0$$"}</MathJax>
        <MathJax>{"$$\\text{KCL: } \\sum I = 0$$"}</MathJax>
      </div>
    </div>
  )
}

function ComponentCard({ name, image, formula, width }: { name: string, image: string, formula: string, width: string }) {
  return (
    <div style={{ textAlign: 'center', padding: '1rem', background: '#fff', borderRadius: '4px', border: '1px solid #ddd' }}>
      <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>{name}</h4>
      <img
        src={image}
        alt={name}
        style={{ width, height: 'auto', display: 'block', margin: '0 auto' }}
      />
      <div style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
        <MathJax inline>{formula}</MathJax>
      </div>
    </div>
  )
}
