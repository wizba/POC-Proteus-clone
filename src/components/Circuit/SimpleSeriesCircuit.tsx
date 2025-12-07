import { useCallback } from 'react'
import {
  ReactFlow,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  Panel,
  addEdge,
} from '@xyflow/react'
import type { Node, Edge, Connection } from '@xyflow/react'
import { LedNode } from './Led/LedNode'
import { ResistorNode } from './Resistor/ResistorNode'
import { SwitchNode } from './Switch/SwitchNode'
import { BatteryNode } from './Battery/BatteryNode'
import { GroundNode } from './Ground/GroundNode'
import { JunctionNode } from './Junction/JunctionNode'
import { ThemeSwitcher } from '../ThemeSwitcher/ThemeSwitcher'
import { useReactFlowTheme } from '../../hooks/useReactFlowTheme'

const nodeTypes = {
  led: LedNode,
  resistor: ResistorNode,
  switch: SwitchNode,
  battery: BatteryNode,
  ground: GroundNode,
  junction: JunctionNode,
}

export function SimpleSeriesCircuit() {
  // Initial nodes - all components on canvas, ready for dynamic connections
  // Click and drag from handles to create connections manually!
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
      position: { x: 250, y: 150 },
      data: { closed: true },
    },
    {
      id: 'junction1',
      type: 'junction',
      position: { x: 250, y: 250 },
      data: {},
    },
    {
      id: 'resistor',
      type: 'resistor',
      position: { x: 150, y: 310 },
      data: { resistance: 220, calculated: false },
    },
    {
      id: 'resistor2',
      type: 'resistor',
      position: { x: 350, y: 310 },
      data: { resistance: 100, calculated: false },
    },
    {
      id: 'junction2',
      type: 'junction',
      position: { x: 250, y: 390 },
      data: {},
    },
    {
      id: 'led',
      type: 'led',
      position: { x: 250, y: 470 },
      data: { forwardVoltage: 2.0, calculated: false },
    },
    {
      id: 'ground',
      type: 'ground',
      position: { x: 250, y: 600 },
      data: {},
    },
  ]

  // Initial edges - will be empty, all connections created dynamically
  const initialEdges: Edge[] = []

  

  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const colorMode = useReactFlowTheme()

  const onConnect = useCallback(
    (params: Connection) => {
      const newEdge = {
        ...params,
        type: 'smoothstep',
        animated: false,
        style: { strokeWidth: 3 },
      }
      setEdges((eds) => addEdge(newEdge, eds))
    },
    [setEdges],
  );

  return (
    <div className="h-full flex-1 flex flex-col">

      {/* Circuit Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          edgesFocusable={true}
          fitView
          attributionPosition="bottom-left"
          colorMode={colorMode}
        >
          <Panel position="top-right">
            <ThemeSwitcher />
          </Panel>
          <Controls />
          <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        </ReactFlow>
      </div>
    </div>
  )
}
