import { useState, useEffect } from 'react'

interface DynamicSVGProps {
  svgPath: string
  width?: string
  color?: string
  name: string
}

export function DynamicSVG({ svgPath, width = '100px', color, name }: DynamicSVGProps) {
  const [svgContent, setSvgContent] = useState<string>('')
  const [scale, setScale] = useState(1)

  useEffect(() => {
    fetch(svgPath)
      .then(res => res.text())
      .then(text => {
        // Parse SVG and potentially modify colors
        if (color) {
          // Simple color replacement - replace common fill/stroke colors
          text = text.replace(/fill="[^"]*"/g, `fill="${color}"`)
          text = text.replace(/stroke="[^"]*"/g, `stroke="${color}"`)
        }
        setSvgContent(text)
      })
  }, [svgPath, color])

  return (
    <div style={{ textAlign: 'center' }}>
      <h4>{name}</h4>
      <div
        style={{
          width,
          height: 'auto',
          transform: `scale(${scale})`,
          transition: 'transform 0.3s ease',
          margin: '0 auto'
        }}
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))}>-</button>
        <span>Scale: {scale.toFixed(1)}x</span>
        <button onClick={() => setScale(s => Math.min(3, s + 0.1))}>+</button>
      </div>
    </div>
  )
}

interface InlineSVGProps {
  width?: number
  height?: number
  color?: string
  resistorValue?: number
}

// Example: Custom inline SVG resistor that can change colors
export function InlineResistor({ width = 100, height = 30, color = '#8C8C8C', resistorValue = 220 }: InlineSVGProps) {
  // Resistor color code map
  const colorMap: { [key: number]: string } = {
    0: '#000000', // Black
    1: '#8B4513', // Brown
    2: '#FF0000', // Red
    3: '#FFA500', // Orange
    4: '#FFFF00', // Yellow
    5: '#00FF00', // Green
    6: '#0000FF', // Blue
    7: '#800080', // Violet
    8: '#808080', // Gray
    9: '#FFFFFF'  // White
  }

  const multiplierMap: { [key: number]: string } = {
    1: '#000000',    // Black (x1)
    10: '#8B4513',   // Brown (x10)
    100: '#FF0000',  // Red (x100)
    1000: '#FFA500', // Orange (x1k)
    10000: '#FFFF00',// Yellow (x10k)
    100000: '#00FF00',// Green (x100k)
    1000000: '#0000FF' // Blue (x1M)
  }

  // Calculate color bands based on resistance value
  const getColorBands = (value: number) => {
    // Convert to string and get significant digits
    const str = value.toString()
    const digits = str.split('').map(Number)

    let band1 = 0
    let band2 = 0
    let multiplier = 0

    if (digits.length >= 2) {
      band1 = digits[0]
      band2 = digits[1]
      multiplier = Math.pow(10, digits.length - 2)
    } else if (digits.length === 1) {
      band1 = digits[0]
      band2 = 0
      multiplier = 1
    }

    return {
      band1: colorMap[band1] || '#000000',
      band2: colorMap[band2] || '#000000',
      multiplier: multiplierMap[multiplier] || '#8B4513',
      tolerance: '#FFD700' // Gold (±5%)
    }
  }

  const bands = getColorBands(resistorValue)

  return (
    <svg width={width} height={height} viewBox="0 0 100 30">
      {/* Resistor body */}
      <rect x="10" y="10" width="80" height="10" fill="#D9B477" stroke={color} strokeWidth="1"/>

      {/* Wire leads */}
      <line x1="0" y1="15" x2="10" y2="15" stroke={color} strokeWidth="2"/>
      <line x1="90" y1="15" x2="100" y2="15" stroke={color} strokeWidth="2"/>

      {/* Color bands */}
      <rect x="20" y="10" width="4" height="10" fill={bands.band1} stroke="#333" strokeWidth="0.5"/>
      <rect x="35" y="10" width="4" height="10" fill={bands.band2} stroke="#333" strokeWidth="0.5"/>
      <rect x="50" y="10" width="4" height="10" fill={bands.multiplier} stroke="#333" strokeWidth="0.5"/>
      <rect x="70" y="10" width="4" height="10" fill={bands.tolerance} stroke="#333" strokeWidth="0.5"/>
    </svg>
  )
}

// Example: LED that can change color
export function InlineLED({ width = 40, height = 60, color = '#FF0000' }: InlineSVGProps) {
  return (
    <svg width={width} height={height} viewBox="0 0 40 60">
      {/* LED body */}
      <circle cx="20" cy="20" r="15" fill={color} opacity="0.3" stroke={color} strokeWidth="2"/>
      <circle cx="20" cy="20" r="10" fill={color} opacity="0.6"/>
      <circle cx="20" cy="20" r="5" fill={color}/>

      {/* Leads */}
      <line x1="15" y1="35" x2="15" y2="60" stroke="#8C8C8C" strokeWidth="2"/>
      <line x1="25" y1="35" x2="25" y2="60" stroke="#8C8C8C" strokeWidth="2"/>

      {/* Anode marker (longer lead) */}
      <line x1="25" y1="60" x2="25" y2="65" stroke="#8C8C8C" strokeWidth="2"/>
    </svg>
  )
}
