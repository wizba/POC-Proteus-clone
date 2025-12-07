import type { Node, Edge } from '@xyflow/react'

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
  resistors: Array<{ id: string; resistance: number; voltage: number; power: number }>
  kvlEquation: string
  ohmsLawSteps: string[]
}

/**
 * Analyzes a circuit using Kirchhoff's Voltage Law (KVL) and Ohm's Law
 *
 * KVL: Sum of all voltages around a closed loop = 0
 * For a series circuit: V_battery - V_R1 - V_R2 - ... - V_LED = 0
 *
 * Ohm's Law: V = I × R
 * Current: I = (V_battery - V_LED) / R_total
 */
export function analyzeCircuit(nodes: Node[], edges: Edge[]): CircuitAnalysisResult | null {
  // Find circuit components
  const battery = nodes.find(n => n.type === 'battery')
  const switchNode = nodes.find(n => n.type === 'switch')
  const led = nodes.find(n => n.type === 'led')
  const resistors = nodes.filter(n => n.type === 'resistor')

  // Check if we have minimum required components
  if (!battery) {
    return null
  }

  // Get circuit parameters
  const batteryVoltage = battery.data.voltage || 0
  const switchClosed = switchNode ? (switchNode.data.closed ?? true) : true
  const ledForwardVoltage = led?.data.forwardVoltage || 0
  const hasSwitch = !!switchNode

  // Calculate total resistance (series circuit)
  const totalResistance = resistors.reduce((sum, r) => sum + (r.data.resistance || 0), 0)

  // If switch is open, no current flows
  if (hasSwitch && !switchClosed) {
    return {
      hasSwitch,
      switchClosed,
      batteryVoltage,
      totalResistance,
      ledForwardVoltage,
      current: 0,
      voltageAcrossResistor: 0,
      voltageAcrossLED: 0,
      powerResistor: 0,
      powerLED: 0,
      powerBattery: 0,
      resistors: resistors.map(r => ({
        id: r.id,
        resistance: r.data.resistance || 0,
        voltage: 0,
        power: 0
      })),
      kvlEquation: '',
      ohmsLawSteps: []
    }
  }

  // Apply Ohm's Law to find current
  // In a series circuit with LED: V_battery = I × R_total + V_LED
  // Therefore: I = (V_battery - V_LED) / R_total
  const current = totalResistance > 0 ? (batteryVoltage - ledForwardVoltage) / totalResistance : 0

  // Calculate voltage across each resistor using Ohm's Law (V = I × R)
  const resistorDetails = resistors.map(r => {
    const resistance = r.data.resistance || 0
    const voltage = current * resistance
    const power = current * voltage // P = I × V = I² × R
    return {
      id: r.id,
      resistance,
      voltage,
      power
    }
  })

  // Total voltage and power across all resistors
  const voltageAcrossResistor = resistorDetails.reduce((sum, r) => sum + r.voltage, 0)
  const powerResistor = resistorDetails.reduce((sum, r) => sum + r.power, 0)

  // LED voltage is constant (forward voltage), power is P = I × V
  const voltageAcrossLED = ledForwardVoltage
  const powerLED = current * ledForwardVoltage

  // Battery power (energy supplied): P = I × V
  const powerBattery = current * batteryVoltage

  // Build KVL equation
  // V_battery - V_R1 - V_R2 - ... - V_LED = 0
  const resistorTerms = resistorDetails.map((r, i) => `V_{R${i + 1}}`).join(' - ')
  const kvlEquation = `V_{battery} - ${resistorTerms}${led ? ' - V_{LED}' : ''} = 0`

  // Build Ohm's Law steps
  const ohmsLawSteps = [
    `V_{battery} = ${batteryVoltage}V`,
    led ? `V_{LED} = ${ledForwardVoltage}V` : '',
    `R_{total} = ${resistorDetails.map((r, i) => `R_{${i + 1}}`).join(' + ')} = ${totalResistance}\\Omega`,
    `I = \\frac{V_{battery} - V_{LED}}{R_{total}} = \\frac{${batteryVoltage} - ${ledForwardVoltage}}{${totalResistance}} = ${current.toFixed(4)}A`,
    ...resistorDetails.map((r, i) =>
      `V_{R${i + 1}} = I \\times R_{${i + 1}} = ${current.toFixed(4)} \\times ${r.resistance} = ${r.voltage.toFixed(2)}V`
    )
  ].filter(Boolean)

  return {
    hasSwitch,
    switchClosed,
    batteryVoltage,
    totalResistance,
    ledForwardVoltage,
    current,
    voltageAcrossResistor,
    voltageAcrossLED,
    powerResistor,
    powerLED,
    powerBattery,
    resistors: resistorDetails,
    kvlEquation,
    ohmsLawSteps
  }
}
