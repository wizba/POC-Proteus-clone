export interface CircuitComponents {
  batteryVoltage: number
  resistance: number
  ledForwardVoltage: number
  switchClosed: boolean
  hasSwitch: boolean
}

export interface CircuitResults {
  current: number
  voltageAcrossResistor: number
  voltageAcrossLED: number
  powerResistor: number
  powerLED: number
  powerBattery: number
}

/**
 * Calculate series circuit values using Ohm's Law and Kirchhoff's Voltage Law
 *
 * For a series circuit: Battery → [Switch] → Resistor → LED → Ground
 *
 * KVL: V_battery = V_resistor + V_LED
 * Ohm's Law: V = I × R
 * Power: P = V × I = I² × R
 */
export function calculateSeriesCircuit(
  components: CircuitComponents
): CircuitResults | null {
  const { batteryVoltage, resistance, ledForwardVoltage, switchClosed, hasSwitch } = components

  // If circuit has a switch and it's open, no current flows
  if (hasSwitch && !switchClosed) {
    return null
  }

  // Apply Kirchhoff's Voltage Law: V_battery = V_R + V_LED
  // The voltage across the resistor is: V_R = V_battery - V_LED
  const voltageAcrossResistor = batteryVoltage - ledForwardVoltage

  // If the battery voltage is less than LED forward voltage, LED won't light up
  if (voltageAcrossResistor <= 0) {
    return {
      current: 0,
      voltageAcrossResistor: 0,
      voltageAcrossLED: 0,
      powerResistor: 0,
      powerLED: 0,
      powerBattery: 0,
    }
  }

  // Calculate current using Ohm's Law: I = V_R / R
  const current = voltageAcrossResistor / resistance

  // LED voltage drop is its forward voltage (when conducting)
  const voltageAcrossLED = ledForwardVoltage

  // Calculate power dissipation: P = I² × R or P = V × I
  const powerResistor = current * current * resistance // I²R
  const powerLED = voltageAcrossLED * current // V×I
  const powerBattery = batteryVoltage * current // Total power from battery

  return {
    current,
    voltageAcrossResistor,
    voltageAcrossLED,
    powerResistor,
    powerLED,
    powerBattery,
  }
}

/**
 * Calculate parallel resistor values
 *
 * For parallel resistors: 1/R_total = 1/R1 + 1/R2 + ... + 1/Rn
 * Or: R_total = 1 / (1/R1 + 1/R2 + ... + 1/Rn)
 */
export function calculateParallelResistance(resistances: number[]): number {
  if (resistances.length === 0) return 0
  if (resistances.length === 1) return resistances[0]

  const reciprocalSum = resistances.reduce((sum, r) => sum + 1 / r, 0)
  return 1 / reciprocalSum
}

/**
 * Calculate current through each parallel resistor using current divider rule
 *
 * For two resistors in parallel:
 * I1 = I_total × (R2 / (R1 + R2))
 * I2 = I_total × (R1 / (R1 + R2))
 */
export function calculateParallelCurrents(
  totalCurrent: number,
  resistances: number[]
): number[] {
  if (resistances.length === 0) return []
  if (resistances.length === 1) return [totalCurrent]

  const totalResistance = calculateParallelResistance(resistances)

  // For each resistor, calculate its current using: I_n = V / R_n
  // Since V is the same across all parallel resistors: V = I_total × R_total
  const voltage = totalCurrent * totalResistance

  return resistances.map(r => voltage / r)
}
