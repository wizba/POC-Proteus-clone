import { Handle, Position, useNodeId } from '@xyflow/react'
import { Card } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { useComponentAnalysis } from '@/contexts/CircuitAnalysisContext'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '../../ui/tooltip'
import { TbCircuitDiode } from "react-icons/tb";


interface LedNodeProps {
    data: {
        forwardVoltage?: number
        color?: 'red' | 'green' | 'blue' | 'yellow' | 'white'
    }
}

export function LedNode({ data }: LedNodeProps) {
    const nodeId = useNodeId()
    const calculated = useComponentAnalysis(nodeId!, 'led')

    const forwardVoltage = data.forwardVoltage || 2.0
    const ledColor = data.color || 'red'
    const current = calculated?.current || 0
    const voltage = calculated?.voltage || 0
    const power = calculated?.power || 0

    // LED is on if current is flowing (> 0.001A)
    const isOn = current > 0.001

    // Calculate brightness (0-1) based on current
    // Typical LED: 20mA = full brightness
    const brightness = Math.min(current / 0.02, 1)

    // LED color mapping
    const colorMap = {
        red: { off: '#ef4444', on: '#dc2626', glow: 'rgba(239, 68, 68, 0.8)' },
        green: { off: '#22c55e', on: '#16a34a', glow: 'rgba(34, 197, 94, 0.8)' },
        blue: { off: '#3b82f6', on: '#2563eb', glow: 'rgba(59, 130, 246, 0.8)' },
        yellow: { off: '#eab308', on: '#ca8a04', glow: 'rgba(234, 179, 8, 0.8)' },
        white: { off: '#f8fafc', on: '#e2e8f0', glow: 'rgba(248, 250, 252, 0.8)' }
    }

    const colors = colorMap[ledColor]
    const currentColor = isOn ? colors.on : colors.off
    const glowIntensity = isOn ? brightness * 100 : 0

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Card className="relative p-3 ">
                        <Handle
                            type="target"
                            position={Position.Top}
                            className="!bg-primary"
                        />

                    
                            {/* LED Visual */}
                            <div className="flex justify-center">
                                <div
                                    className="relative transition-all duration-200"
                                    style={{
                                        filter: isOn
                                            ? `drop-shadow(0 0 ${glowIntensity * 0.2}px ${colors.glow})`
                                            : 'none'
                                    }}
                                >
                                    {/* LED Body */}
                                    <div className= {`transition-all duration-200`} style={{background: currentColor,borderRadius: "100px",
    padding: "2px",
    fontSize: "20px"}} >
                                        <TbCircuitDiode className='rotate-90'  size={32}/>
                                    </div>
                                        

                                    {/* Glow effect */}
                                    {/* {isOn && (
                                        <div
                                            className="absolute inset-0 rounded-full transition-all duration-200"
                                            style={{
                                                background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
                                                opacity: brightness * 0.6,
                                                filter: `blur(${glowIntensity * 0.15}px)`
                                            }}
                                        />
                                    )} */}
                                </div>
                            </div>

                            {/* Status Badge */}
                            {/* <div className="flex justify-center">
                                {isOn ? (
                                    <Badge
                                        className="text-xs"
                                        style={{
                                            backgroundColor: currentColor,
                                            color: ledColor === 'white' ? '#000' : '#fff'
                                        }}
                                    >
                                        On
                                    </Badge>
                                ) : (
                                    <Badge variant="secondary" className="text-xs">
                                        Off
                                    </Badge>
                                )}
                            </div>*/}

                            {/* Compact Specs */}
                            {/* <div className="text-center text-xs text-muted-foreground pt-1">
                                {forwardVoltage}V • {ledColor.toUpperCase()}
                            </div>  */}
                    

                        <Handle
                            type="source"
                            position={Position.Bottom}
                            className="!bg-primary"
                        />
                    </Card>
                </TooltipTrigger>
                <TooltipContent side="right" className="space-y-2 min-w-[250px]">
                    <div className="font-semibold text-base border-b pb-1">LED ({ledColor.toUpperCase()})</div>

                    {/* Specifications */}
                    <div className="space-y-1">
                        <div className="text-xs font-semibold text-muted-foreground">Specifications</div>
                        <div className="grid grid-cols-2 gap-x-3 text-sm">
                            <div className="text-muted-foreground">Forward Voltage:</div>
                            <div className="font-medium text-right">{forwardVoltage}V</div>
                            <div className="text-muted-foreground">Color:</div>
                            <div className="font-medium text-right capitalize">{ledColor}</div>
                        </div>
                    </div>

                    {/* Operating Conditions */}
                    {calculated && (
                        <div className="space-y-1 border-t pt-2">
                            <div className="text-xs font-semibold text-muted-foreground">Actual Operating Conditions</div>
                            <div className="grid grid-cols-2 gap-x-3 text-sm">
                                <div className="text-muted-foreground">Voltage:</div>
                                <div className="font-medium text-right">{voltage.toFixed(2)}V</div>
                                <div className="text-muted-foreground">Current:</div>
                                <div className="font-medium text-right">{(current * 1000).toFixed(1)}mA</div>
                                <div className="text-muted-foreground">Power:</div>
                                <div className="font-medium text-right">{power.toFixed(3)}W</div>
                                <div className="text-muted-foreground">Brightness:</div>
                                <div className="font-medium text-right">{(brightness * 100).toFixed(0)}%</div>
                            </div>
                        </div>
                    )}

                    {!calculated && (
                        <div className="text-xs text-muted-foreground italic mt-2">
                            Connect to circuit to see operating values
                        </div>
                    )}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}
