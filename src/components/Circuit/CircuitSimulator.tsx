import { useCallback, useEffect, useRef, useMemo } from 'react'
import {
  ReactFlow,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  Panel,
  addEdge,
  reconnectEdge,
} from '@xyflow/react'
import type { Node, Edge, Connection } from '@xyflow/react'
import { LedNode } from './Led/LedNode'
import { ResistorNode } from './Resistor/ResistorNode'
import { SwitchNode } from './Switch/SwitchNode'
import { BatteryNode } from './Battery/BatteryNode'
import { GroundNode } from './Ground/GroundNode'
import { JunctionNode } from './Junction/JunctionNode'
import { LightBulbNode } from './LightBulb/LightBulbNode'
import { ThemeSwitcher } from '../ThemeSwitcher/ThemeSwitcher'
import { useReactFlowTheme } from '../../hooks/useReactFlowTheme'
import { CircuitAnalysisPanel } from './Analysis/CircuitAnalysisPanel'
import { analyzeCircuitAdvanced } from '@/utils/advancedCircuitAnalyzer'
import { CircuitAnalysisProvider } from '@/contexts/CircuitAnalysisContext'

const nodeTypes = {
  led: LedNode,
  resistor: ResistorNode,
  switch: SwitchNode,
  battery: BatteryNode,
  ground: GroundNode,
  junction: JunctionNode,
  lightbulb: LightBulbNode,
}

export function CircuitSimulator() {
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
    // {
    //   id: 'junction1',
    //   type: 'junction',
    //   position: { x: 250, y: 250 },
    //   data: {},
    // },
    {
      id: 'resistor',
      type: 'resistor',
      position: { x: 150, y: 310 },
      data: { resistance: 220, calculated: false },
    },
    // {
    //   id: 'resistor2',
    //   type: 'resistor',
    //   position: { x: 350, y: 310 },
    //   data: { resistance: 100, calculated: false },
    // },
    // {
    //   id: 'junction2',
    //   type: 'junction',
    //   position: { x: 250, y: 390 },
    //   data: {},
    // },
    // {
    //   id: 'led',
    //   type: 'led',
    //   position: { x: 250, y: 470 },
    //   data: { forwardVoltage: 2.0, calculated: false },
    // },
    {
      id: 'ground',
      type: 'ground',
      position: { x: 250, y: 600 },
      data: {},
    },
  ]

  
  const withLednewinitNodes: Node[] = [
    {
        id: "battery",
        type: "battery",
        position: {
            x: -255,
            y: 345
        },
        data: {
            voltage: 12,
            calculated: false
        }
    },
    {
        id: "switch",
        type: "switch",
        position: {
            x: -60,
            y: 315
        },
        data: {
            closed: true,
            onToggle: undefined // Will be set later
        }
    },
    {
        id: "resistor",
        type: "resistor",
        position: {
            x: 150,
            y: 310
        },
        data: {
            resistance: 10,
            calculated: false
        }
    },
    {
        id: "lightbulb1",
        type: "led",
        position: {
            x: 350,
            y: 400
        },
        data: {
            ratedVoltage: 12,
            powerRating: 6,
            calculated: false
        }
    },
    {
        id: "ground",
        type: "ground",
        position: {
            x: 240,
            y: 570
        },
        data: {}
    }
  ]

    const ledInitialEdges: Edge[] = [
    {
        "source": "battery",
        "target": "switch",
        "animated": false,
        "id": "xy-edge__battery-switch",
        type:"smoothstep"
    },
    {
        "source": "switch",
        "target": "resistor",
        "animated": false,
        "id": "xy-edge__switch-resistor",
        type:"smoothstep"
    },
    {
        "source": "resistor",
        "target": "lightbulb1",
        "animated": false,
        "id": "xy-edge__resistor-lightbulb1",
        type:"smoothstep"
    },
    {
        "source": "lightbulb1",
        "target": "ground",
        "animated": false,
        "id": "xy-edge__lightbulb1-ground",
        type:"smoothstep"
    }
  ]


  const newinitNodes: Node[] = [
    {
        id: "battery",
        type: "battery",
        position: {
            x: -255,
            y: 345
        },
        data: {
            voltage: 12,
            calculated: false
        }
    },
    {
        id: "switch",
        type: "switch",
        position: {
            x: -60,
            y: 315
        },
        data: {
            closed: true,
            onToggle: undefined // Will be set later
        }
    },
    {
        id: "resistor",
        type: "resistor",
        position: {
            x: 150,
            y: 310
        },
        data: {
            resistance: 10,
            calculated: false
        }
    },
    {
        id: "lightbulb1",
        type: "lightbulb",
        position: {
            x: 350,
            y: 400
        },
        data: {
            ratedVoltage: 12,
            powerRating: 6,
            calculated: false
        }
    },
    {
        id: "ground",
        type: "ground",
        position: {
            x: 240,
            y: 570
        },
        data: {}
    }
  ]

  // Initial edges - pre-connected circuit
  const initialEdges: Edge[] = [
    {
        "source": "battery",
        "target": "switch",
        "animated": false,
        "id": "xy-edge__battery-switch",
        type:"smoothstep"
    },
    {
        "source": "switch",
        "target": "resistor",
        "animated": false,
        "id": "xy-edge__switch-resistor",
        type:"smoothstep"
    },
    {
        "source": "resistor",
        "target": "lightbulb1",
        "animated": false,
        "id": "xy-edge__resistor-lightbulb1",
        type:"smoothstep"
    },
    {
        "source": "lightbulb1",
        "target": "ground",
        "animated": false,
        "id": "xy-edge__lightbulb1-ground",
        type:"smoothstep"
    }
  ]



  const [nodes, setNodes, onNodesChange] = useNodesState(withLednewinitNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const colorMode = useReactFlowTheme();
  const edgeReconnectSuccessful = useRef(true);

  // Handle switch toggle
  const handleSwitchToggle = useCallback((closed: boolean) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === 'switch') {
          return {
            ...node,
            data: { ...node.data, closed }
          }
        }
        return node
      })
    )
  }, [setNodes])

  // Add onToggle callback to switch node
  useEffect(() => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === 'switch') {
          return {
            ...node,
            data: { ...node.data, onToggle: handleSwitchToggle }
          }
        }
        return node
      })
    )
  }, [handleSwitchToggle, setNodes])

  // Update edge animations based on switch state
  useEffect(() => {
    const switchNode = nodes.find(n => n.id === 'switch')
    const isClosed = switchNode?.data?.closed ?? true

    setEdges((eds) =>
      eds.map((edge) => {
        return {
          ...edge,
          animated: isClosed as boolean,
          style: {
            ...edge.style,
            strokeWidth: isClosed ? 3 : 2,
          }
        } as Edge
      })
    )
  }, [nodes, setEdges])

  const onConnect = useCallback(
    (params: Connection) => {
      const switchNode = nodes.find(n => n.id === 'switch')
      const isClosed = switchNode?.data?.closed ?? true

      const newEdge = {
        ...params,
        type: 'smoothstep',
        animated: isClosed,
        style: { strokeWidth: isClosed ? 3 : 2 },
      }
      setEdges((eds) => addEdge(newEdge, eds))
    },
    [setEdges, nodes],
  );

  const onReconnectStart = useCallback(() => {
    edgeReconnectSuccessful.current = false;
  }, []);

  useEffect(()=>{
    console.log(edges)
  },[nodes])

  const onReconnect = useCallback((oldEdge: any, newConnection: Connection) => {
    edgeReconnectSuccessful.current = true;
    setEdges((els) => reconnectEdge(oldEdge, newConnection, els));
  }, [setEdges]);
 
  const onReconnectEnd = useCallback((_: any, edge: { id: string }) => {
    if (!edgeReconnectSuccessful.current) {
      setEdges((eds) => eds.filter((e) => e.id !== edge.id));
    }

    edgeReconnectSuccessful.current = true;
  }, [setEdges]);

  // Calculate circuit analysis in real-time using advanced analyzer
  const circuitAnalysis = useMemo(() => {
    const analysis = analyzeCircuitAdvanced(nodes, edges)
    return analysis || {
      hasSwitch: false,
      switchClosed: false,
      batteryVoltage: 0,
      totalResistance: 0,
      ledForwardVoltage: 0,
      current: 0,
      voltageAcrossResistor: 0,
      voltageAcrossLED: 0,
      powerResistor: 0,
      powerLED: 0,
      powerBattery: 0,
      kvlEquation: '',
      ohmsLawSteps: [],
      resistors: [],
      lightBulbs: [],
      leds: []
    }
  }, [nodes, edges])

  // Enrich nodes with calculated values for rendering (without triggering state updates)
  const enrichedNodes = useMemo(() => {
    return nodes.map((node) => {
      // Update resistors with calculated values
      if (node.type === 'resistor') {
        const resistorData = circuitAnalysis.resistors.find(r => r.id === node.id)
        if (resistorData) {
          return {
            ...node,
            data: {
              ...node.data,
              voltage: resistorData.voltage,
              current: resistorData.current,
              power: resistorData.power,
              calculated: true
            }
          }
        }
      }

      // Update light bulbs with calculated values
      if (node.type === 'lightbulb') {
        const bulbData = circuitAnalysis.lightBulbs.find(b => b.id === node.id)
        if (bulbData) {
          return {
            ...node,
            data: {
              ...node.data,
              voltage: bulbData.voltage,
              current: bulbData.current,
              power: bulbData.power,
              calculated: true
            }
          }
        }
      }

      return node
    })
  }, [nodes, circuitAnalysis])

  return (
    <CircuitAnalysisProvider analysis={circuitAnalysis}>
      <>
        {/* Circuit Canvas */}
        <div className="h-full flex-1">
          <ReactFlow
            nodes={enrichedNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            edgesFocusable={true}
            fitView
            attributionPosition="bottom-left"
            colorMode={colorMode}
            onReconnect={onReconnect}
            onReconnectStart={onReconnectStart}
            onReconnectEnd={onReconnectEnd}
          >
            <Panel position="top-right">
              <ThemeSwitcher />
            </Panel>
            <Controls />
            <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
          </ReactFlow>
        </div>

        {/* Circuit Analysis Panel */}
        <CircuitAnalysisPanel circuitState={circuitAnalysis} />
      </>
    </CircuitAnalysisProvider>
  )
}
