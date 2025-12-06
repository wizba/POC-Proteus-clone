import { useState } from 'react'
import { MathJax } from 'better-react-mathjax'
import {
  ReactFlow,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
} from '@xyflow/react'
import type { Node, Edge } from '@xyflow/react'
import { LedNode } from './Led/LedNode'
import { ResistorNode } from './Resistor/ResistorNode'
import { SwitchNode } from './Switch/SwitchNode'
import { BatteryNode } from './Battery/BatteryNode'
import { GroundNode } from './Ground/GroundNode'

interface CircuitState {
  voltage: number        // Battery voltage
  resistance: number     // Resistor value
  ledForwardVoltage: number  // LED forward voltage
  current?: number       // Calculated current
  voltageAcrossResistor?: number
  voltageAcrossLED?: number
  powerResistor?: number
  powerLED?: number
}




const nodeTypes = {
  led: LedNode,
  resistor: ResistorNode,
  switch: SwitchNode,
  battery: BatteryNode,
  ground: GroundNode,
}

export function SimpleSeriesCircuit() {
  // Initial nodes - series circuit: Battery → Switch → Resistor → LED → Ground
  const initialNodes: Node[] = [
    {
      id: 'battery',
      type: 'battery',
      position: { x: 250, y: 50 },
      data: { voltage: 9, calculated: false },
    },
    {
      id: 'switch',
      type: 'switch',
      position: { x: 250, y: 180 },
      data: { closed: true },
    },
    {
      id: 'resistor',
      type: 'resistor',
      position: { x: 250, y: 310 },
      data: { resistance: 220, calculated: false },
    },
    {
      id: 'led',
      type: 'led',
      position: { x: 250, y: 440 },
      data: { forwardVoltage: 2.0, calculated: false },
    },
    {
      id: 'ground',
      type: 'ground',
      position: { x: 250, y: 570 },
      data: {},
    },
  ]

  // Initial edges - series connections
  const initialEdges: Edge[] = [
    {
      id: 'e1',
      source: 'battery',
      target: 'switch',
      animated: false,
      style: { stroke: '#888', strokeWidth: 3 },
    },
    {
      id: 'e2',
      source: 'switch',
      target: 'resistor',
      animated: false,
      style: { stroke: '#888', strokeWidth: 3 },
    },
    {
      id: 'e3',
      source: 'resistor',
      target: 'led',
      animated: false,
      style: { stroke: '#888', strokeWidth: 3 },
    },
    {
      id: 'e4',
      source: 'led',
      target: 'ground',
      animated: false,
      style: { stroke: '#888', strokeWidth: 3 },
    },
  ]

  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, , onEdgesChange] = useEdgesState(initialEdges)




  return (
    <div className="h-[calc(100vh-73px)]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
        colorMode="dark"
      >
        <Controls />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  )
}
