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
  resistors: Array<{ id: string; resistance: number; voltage: number; power: number; current: number }>
  lightBulbs: Array<{ id: string; resistance: number; voltage: number; power: number; current: number; ratedVoltage: number; powerRating: number }>
  leds: Array<{ id: string; forwardVoltage: number; voltage: number; current: number; power: number; color: string }>
  kvlEquation: string
  ohmsLawSteps: string[]
}

interface ComponentData {
  type: string
  id: string
  connections: string[]
  resistance?: number
  voltage?: number
  forwardVoltage?: number
  closed?: boolean
}

interface CircuitGraph {
  components: Map<string, ComponentData>
  adjacency: Map<string, Set<string>>
}

/**
 * Advanced circuit analyzer using graph-based analysis
 * Handles series, parallel, and mixed circuit topologies
 */
export function analyzeCircuitAdvanced(nodes: Node[], edges: Edge[]): CircuitAnalysisResult | null {
  // Find key components
  const battery = nodes.find(n => n.type === 'battery')
  const switchNode = nodes.find(n => n.type === 'switch')
  const led = nodes.find(n => n.type === 'led')
  const resistors = nodes.filter(n => n.type === 'resistor')
  const lightBulbs = nodes.filter(n => n.type === 'lightbulb')
  const ground = nodes.find(n => n.type === 'ground')

  if (!battery || !ground) {
    return null
  }

  // Get circuit parameters
  const batteryVoltage = battery.data.voltage || 0
  const switchClosed = switchNode ? (switchNode.data.closed ?? true) : true
  const ledForwardVoltage = led?.data.forwardVoltage || 0
  const hasSwitch = !!switchNode

  // Calculate light bulb resistances: R = V²/P
  const lightBulbsWithResistance = lightBulbs.map(bulb => {
    const ratedVoltage = bulb.data.ratedVoltage || 12
    const powerRating = bulb.data.powerRating || 5
    const resistance = ratedVoltage > 0 && powerRating > 0
      ? (ratedVoltage * ratedVoltage) / powerRating
      : 0
    return {
      ...bulb,
      calculatedResistance: resistance,
      ratedVoltage,
      powerRating
    }
  })

  // Find LEDs in circuit
  const leds = nodes.filter(n => n.type === 'led')

  // If switch is open, no current flows
  if (hasSwitch && !switchClosed) {
    const totalResistance = resistors.reduce((sum, r) => sum + (r.data.resistance || 0), 0) +
                           lightBulbsWithResistance.reduce((sum, b) => sum + b.calculatedResistance, 0)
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
        power: 0,
        current: 0
      })),
      lightBulbs: lightBulbsWithResistance.map(b => ({
        id: b.id,
        resistance: b.calculatedResistance,
        voltage: 0,
        power: 0,
        current: 0,
        ratedVoltage: b.ratedVoltage,
        powerRating: b.powerRating
      })),
      leds: leds.map(l => ({
        id: l.id,
        forwardVoltage: l.data.forwardVoltage || 2.0,
        voltage: 0,
        current: 0,
        power: 0,
        color: l.data.color || 'red'
      })),
      kvlEquation: '',
      ohmsLawSteps: []
    }
  }

  // Build circuit graph
  const graph = buildCircuitGraph(nodes, edges)

  // Detect circuit topology and calculate
  const result = analyzeCircuitTopology(graph, battery, ground, resistors, lightBulbsWithResistance, leds, batteryVoltage, ledForwardVoltage)

  return {
    hasSwitch,
    switchClosed,
    ...result
  }
}

/**
 * Build a graph representation of the circuit
 */
function buildCircuitGraph(nodes: Node[], edges: Edge[]): CircuitGraph {
  const components = new Map<string, ComponentData>()
  const adjacency = new Map<string, Set<string>>()

  // Add all components
  nodes.forEach(node => {
    components.set(node.id, {
      type: node.type || 'unknown',
      id: node.id,
      connections: [],
      resistance: node.data.resistance,
      voltage: node.data.voltage,
      forwardVoltage: node.data.forwardVoltage,
      closed: node.data.closed
    })
    adjacency.set(node.id, new Set())
  })

  // Build adjacency list from edges
  edges.forEach(edge => {
    if (edge.source && edge.target) {
      adjacency.get(edge.source)?.add(edge.target)
      adjacency.get(edge.target)?.add(edge.source)
    }
  })

  return { components, adjacency }
}

/**
 * Analyze circuit topology and calculate values
 */
function analyzeCircuitTopology(
  graph: CircuitGraph,
  battery: Node,
  ground: Node,
  resistors: Node[],
  lightBulbsWithResistance: any[],
  leds: Node[],
  batteryVoltage: number,
  ledForwardVoltage: number
): Omit<CircuitAnalysisResult, 'hasSwitch' | 'switchClosed'> {

  // Check if circuit is purely series
  if (isSeriesCircuit(graph, battery, ground)) {
    return analyzeSeriesCircuit(resistors, lightBulbsWithResistance, leds, batteryVoltage, ledForwardVoltage)
  }

  // Check if circuit has parallel branches
  if (hasParallelBranches(graph, battery, ground)) {
    return analyzeParallelCircuit(graph, battery, ground, resistors, lightBulbsWithResistance, leds, batteryVoltage, ledForwardVoltage)
  }

  // Fallback to series analysis
  return analyzeSeriesCircuit(resistors, lightBulbsWithResistance, leds, batteryVoltage, ledForwardVoltage)
}

/**
 * Check if circuit is purely series (one path from battery to ground)
 */
function isSeriesCircuit(graph: CircuitGraph, battery: Node, ground: Node): boolean {
  const visited = new Set<string>()
  const path: string[] = []

  function dfs(nodeId: string, target: string): boolean {
    if (nodeId === target) return true
    if (visited.has(nodeId)) return false

    visited.add(nodeId)
    path.push(nodeId)

    const neighbors = graph.adjacency.get(nodeId) || new Set()

    // If more than 2 connections (excluding junction nodes), it's not series
    if (neighbors.size > 2 && graph.components.get(nodeId)?.type !== 'junction') {
      return false
    }

    for (const neighbor of neighbors) {
      if (dfs(neighbor, target)) return true
    }

    path.pop()
    return false
  }

  return dfs(battery.id, ground.id)
}

/**
 * Check if circuit has parallel branches
 */
function hasParallelBranches(graph: CircuitGraph, battery: Node, ground: Node): boolean {
  const visited = new Set<string>()
  let pathCount = 0

  function findAllPaths(nodeId: string, target: string, currentPath: Set<string>) {
    if (nodeId === target) {
      pathCount++
      return
    }

    if (currentPath.has(nodeId)) return
    currentPath.add(nodeId)

    const neighbors = graph.adjacency.get(nodeId) || new Set()
    for (const neighbor of neighbors) {
      if (!currentPath.has(neighbor)) {
        findAllPaths(neighbor, target, new Set(currentPath))
      }
    }
  }

  findAllPaths(battery.id, ground.id, new Set())
  return pathCount > 1
}

/**
 * Analyze a series circuit
 */
function analyzeSeriesCircuit(
  resistors: Node[],
  lightBulbsWithResistance: any[],
  leds: Node[],
  batteryVoltage: number,
  ledForwardVoltage: number
): Omit<CircuitAnalysisResult, 'hasSwitch' | 'switchClosed'> {

  // Calculate total resistance including light bulbs
  const resistorResistance = resistors.reduce((sum, r) => sum + (r.data.resistance || 0), 0)
  const lightBulbResistance = lightBulbsWithResistance.reduce((sum, b) => sum + b.calculatedResistance, 0)
  const totalResistance = resistorResistance + lightBulbResistance
  const current = totalResistance > 0 ? (batteryVoltage - ledForwardVoltage) / totalResistance : 0

  // Calculate values for resistors
  const resistorDetails = resistors.map(r => {
    const resistance = r.data.resistance || 0
    const voltage = current * resistance
    const power = current * voltage
    return {
      id: r.id,
      resistance,
      voltage,
      power,
      current
    }
  })

  // Calculate values for light bulbs
  const lightBulbDetails = lightBulbsWithResistance.map(b => {
    const resistance = b.calculatedResistance
    const voltage = current * resistance
    const power = current * voltage
    return {
      id: b.id,
      resistance,
      voltage,
      power,
      current,
      ratedVoltage: b.ratedVoltage,
      powerRating: b.powerRating
    }
  })

  // Calculate values for LEDs
  const ledDetails = leds.map(l => {
    const forwardVoltage = l.data.forwardVoltage || 2.0
    const voltage = forwardVoltage // LEDs have fixed voltage drop
    const power = current * voltage
    return {
      id: l.id,
      forwardVoltage,
      voltage,
      current,
      power,
      color: l.data.color || 'red'
    }
  })

  const voltageAcrossResistor = resistorDetails.reduce((sum, r) => sum + r.voltage, 0)
  const powerResistor = resistorDetails.reduce((sum, r) => sum + r.power, 0)
  const voltageAcrossLED = ledForwardVoltage
  const powerLED = current * ledForwardVoltage
  const powerBattery = current * batteryVoltage

  const resistorTerms = resistorDetails.map((r, i) => `V_{R${i + 1}}`).join(' - ')
  const kvlEquation = `V_{battery} - ${resistorTerms} - V_{LED} = 0`

  const ohmsLawSteps = [
    `V_{battery} = ${batteryVoltage}V`,
    `V_{LED} = ${ledForwardVoltage}V`,
    `R_{total} = ${resistorDetails.map((r, i) => `${r.resistance}`).join(' + ')} = ${totalResistance}\\Omega`,
    `I = \\frac{V_{battery} - V_{LED}}{R_{total}} = \\frac{${batteryVoltage} - ${ledForwardVoltage}}{${totalResistance}} = ${current.toFixed(4)}A`,
  ]

  return {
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
    lightBulbs: lightBulbDetails,
    leds: ledDetails,
    kvlEquation,
    ohmsLawSteps
  }
}

/**
 * Analyze a circuit with parallel branches using equivalent resistance
 */
function analyzeParallelCircuit(
  graph: CircuitGraph,
  battery: Node,
  ground: Node,
  resistors: Node[],
  lightBulbsWithResistance: any[],
  leds: Node[],
  batteryVoltage: number,
  ledForwardVoltage: number
): Omit<CircuitAnalysisResult, 'hasSwitch' | 'switchClosed'> {

  // Combine resistors and light bulbs for topology analysis
  const allResistiveLoads = [
    ...resistors,
    ...lightBulbsWithResistance.map(b => ({
      ...b,
      type: 'lightbulb',
      data: { ...b.data, resistance: b.calculatedResistance }
    }))
  ]

  // Find parallel groups by detecting branches
  const parallelGroups = findParallelGroups(graph, battery, ground, allResistiveLoads)

  // Calculate equivalent resistance for each group
  let totalResistance = 0
  const resistorDetails: Array<{ id: string; resistance: number; voltage: number; power: number; current: number }> = []
  const lightBulbDetails: Array<{ id: string; resistance: number; voltage: number; power: number; current: number; ratedVoltage: number; powerRating: number }> = []

  if (parallelGroups.length === 0) {
    // No parallel detected, treat as series
    return analyzeSeriesCircuit(resistors, lightBulbsWithResistance, batteryVoltage, ledForwardVoltage)
  }

  // Calculate equivalent resistance for parallel groups
  parallelGroups.forEach(group => {
    if (group.length === 1) {
      // Single component (series)
      const component = group[0]
      const resistance = component.type === 'lightbulb'
        ? (component as any).calculatedResistance
        : (component.data.resistance || 0)
      totalResistance += resistance
    } else {
      // Parallel components: 1/R_eq = 1/R1 + 1/R2 + ...
      const reciprocalSum = group.reduce((sum, component) => {
        const resistance = component.type === 'lightbulb'
          ? (component as any).calculatedResistance
          : (component.data.resistance || 1)
        return sum + 1 / resistance
      }, 0)
      const equivalentR = 1 / reciprocalSum
      totalResistance += equivalentR
    }
  })

  // Calculate total current from battery
  const totalCurrent = totalResistance > 0 ? (batteryVoltage - ledForwardVoltage) / totalResistance : 0

  // Calculate current and voltage for each component
  parallelGroups.forEach(group => {
    if (group.length === 1) {
      // Series component gets full current
      const component = group[0]
      const resistance = component.type === 'lightbulb'
        ? (component as any).calculatedResistance
        : (component.data.resistance || 0)
      const voltage = totalCurrent * resistance
      const power = totalCurrent * voltage

      if (component.type === 'lightbulb') {
        lightBulbDetails.push({
          id: component.id,
          resistance,
          voltage,
          power,
          current: totalCurrent,
          ratedVoltage: (component as any).ratedVoltage,
          powerRating: (component as any).powerRating
        })
      } else {
        resistorDetails.push({
          id: component.id,
          resistance,
          voltage,
          power,
          current: totalCurrent
        })
      }
    } else {
      // Parallel components share voltage
      const reciprocalSum = group.reduce((sum, component) => {
        const resistance = component.type === 'lightbulb'
          ? (component as any).calculatedResistance
          : (component.data.resistance || 1)
        return sum + 1 / resistance
      }, 0)
      const equivalentR = 1 / reciprocalSum
      const groupVoltage = totalCurrent * equivalentR

      group.forEach(component => {
        const resistance = component.type === 'lightbulb'
          ? (component as any).calculatedResistance
          : (component.data.resistance || 0)
        const current = groupVoltage / resistance // I = V/R for each branch
        const power = current * groupVoltage

        if (component.type === 'lightbulb') {
          lightBulbDetails.push({
            id: component.id,
            resistance,
            voltage: groupVoltage,
            power,
            current,
            ratedVoltage: (component as any).ratedVoltage,
            powerRating: (component as any).powerRating
          })
        } else {
          resistorDetails.push({
            id: component.id,
            resistance,
            voltage: groupVoltage,
            power,
            current
          })
        }
      })
    }
  })

  const voltageAcrossResistor = resistorDetails.reduce((sum, r) => sum + r.voltage, 0) / (parallelGroups.length || 1)
  const powerResistor = resistorDetails.reduce((sum, r) => sum + r.power, 0)
  const voltageAcrossLED = ledForwardVoltage
  const powerLED = totalCurrent * ledForwardVoltage
  const powerBattery = totalCurrent * batteryVoltage

  // Calculate values for LEDs
  const ledDetails = leds.map(l => {
    const forwardVoltage = l.data.forwardVoltage || 2.0
    const voltage = forwardVoltage // LEDs have fixed voltage drop
    const power = totalCurrent * voltage
    return {
      id: l.id,
      forwardVoltage,
      voltage,
      current: totalCurrent,
      power,
      color: l.data.color || 'red'
    }
  })

  return {
    batteryVoltage,
    totalResistance,
    ledForwardVoltage,
    current: totalCurrent,
    voltageAcrossResistor,
    voltageAcrossLED,
    powerResistor,
    powerLED,
    powerBattery,
    resistors: resistorDetails,
    lightBulbs: lightBulbDetails,
    leds: ledDetails,
    kvlEquation: 'Mixed topology - see individual component values',
    ohmsLawSteps: [
      `Total Current: ${totalCurrent.toFixed(4)}A`,
      `Equivalent Resistance: ${totalResistance.toFixed(2)}\\Omega`
    ]
  }
}

/**
 * Find groups of resistors that are in parallel
 */
function findParallelGroups(
  graph: CircuitGraph,
  battery: Node,
  ground: Node,
  resistors: Node[]
): Node[][] {

  // Simple heuristic: check if resistors share common nodes
  const groups: Node[][] = []
  const processed = new Set<string>()

  resistors.forEach(r1 => {
    if (processed.has(r1.id)) return

    const group = [r1]
    processed.add(r1.id)

    // Find resistors connected in parallel (share same start/end nodes)
    const r1Neighbors = Array.from(graph.adjacency.get(r1.id) || [])

    resistors.forEach(r2 => {
      if (r1.id === r2.id || processed.has(r2.id)) return

      const r2Neighbors = Array.from(graph.adjacency.get(r2.id) || [])

      // Check if they share the same connection points
      const sharedConnections = r1Neighbors.filter(n => r2Neighbors.includes(n))
      if (sharedConnections.length >= 2) {
        group.push(r2)
        processed.add(r2.id)
      }
    })

    groups.push(group)
  })

  return groups
}
