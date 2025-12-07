import { createContext, useContext, ReactNode } from 'react'

export interface CircuitAnalysisResult {
  hasSwitch: boolean
  switchClosed: boolean
  batteryVoltage: number
  totalResistance: number
  ledForwardVoltage: number
  current: number
  voltageAcrossResistor: number
  voltageAcrossLED: number
  powerResistor: number
  powerLED: number
  powerBattery: number
  resistors: Array<{ id: string; resistance: number; voltage: number; power: number; current: number }>
  lightBulbs: Array<{ id: string; resistance: number; voltage: number; power: number; current: number; ratedVoltage: number; powerRating: number }>
  leds: Array<{ id: string; forwardVoltage: number; voltage: number; current: number; power: number; color: string }>
  kvlEquation: string
  ohmsLawSteps: string[]
}

interface CircuitAnalysisContextType {
  analysis: CircuitAnalysisResult | null
}

const CircuitAnalysisContext = createContext<CircuitAnalysisContextType | undefined>(undefined)

export function CircuitAnalysisProvider({ children, analysis }: { children: ReactNode; analysis: CircuitAnalysisResult | null }) {
  return (
    <CircuitAnalysisContext.Provider value={{ analysis }}>
      {children}
    </CircuitAnalysisContext.Provider>
  )
}

export function useCircuitAnalysis() {
  const context = useContext(CircuitAnalysisContext)
  if (context === undefined) {
    throw new Error('useCircuitAnalysis must be used within CircuitAnalysisProvider')
  }
  return context
}

// Helper hook to get calculated values for a specific component by ID
export function useComponentAnalysis(componentId: string, componentType: 'resistor' | 'lightbulb' | 'led') {
  const { analysis } = useCircuitAnalysis()

  if (!analysis) return null

  switch (componentType) {
    case 'resistor':
      return analysis.resistors.find(r => r.id === componentId)
    case 'lightbulb':
      return analysis.lightBulbs.find(b => b.id === componentId)
    case 'led':
      return analysis.leds.find(l => l.id === componentId)
    default:
      return null
  }
}
