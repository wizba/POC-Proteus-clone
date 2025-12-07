import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { IoIosBulb } from 'react-icons/io'
import { MdWarning } from 'react-icons/md'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '../../ui/tooltip'

interface LightBulbNodeProps {
    data: {
        ratedVoltage: number // e.g., 12V
        powerRating: number // e.g., 5W (to calculate resistance)
        voltage?: number // Actual voltage across bulb (calculated)
        current?: number // Current through bulb (calculated)
        power?: number // Actual power dissipation (calculated)
        calculated?: boolean
    }
}

export function LightBulbNode({ data }: LightBulbNodeProps) {
    const {
        ratedVoltage,
        powerRating,
        voltage = 0,
        current = 0,
        power = 0,
        calculated = false
    } = data

    // Calculate resistance: R = V²/P
    const resistance = ratedVoltage > 0 && powerRating > 0
        ? (ratedVoltage * ratedVoltage) / powerRating
        : 0

    // Calculate brightness level (0 to 1)
    // Bulb is brightest at rated voltage, dims below, warns above
    const brightnessRatio = ratedVoltage > 0 ? voltage / ratedVoltage : 0
    const brightness = Math.min(brightnessRatio, 1.5) // Cap at 150% for visual purposes

    // Determine bulb state
    const isOff = voltage < ratedVoltage * 0.1 // Less than 10% voltage = off
    const isOverVoltage = voltage > ratedVoltage * 1.2 // More than 120% = warning
    const isCritical = voltage > ratedVoltage * 1.5 // More than 150% = critical

    // Calculate glow intensity for CSS
    const glowIntensity = Math.max(0, Math.min(brightness * 100, 150))
    const glowColor = isCritical
        ? 'rgba(239, 68, 68, 0.8)' // red glow for critical
        : isOverVoltage
            ? 'rgba(251, 191, 36, 0.8)' // amber glow for overvoltage
            : 'rgba(250, 204, 21, 0.9)' // yellow glow for normal

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Card className="relative p-3 min-w-[120px]">
                        <Handle
                            type="target"
                            position={Position.Top}
                            className="!bg-primary"
                        />

                        <div className="space-y-2">
                            {/* Light Bulb Icon with Glow Effect */}
                            <div className="flex justify-center">
                                <div
                                    className="relative p-3 rounded-full transition-all duration-300"
                                    style={{
                                        backgroundColor: isOff
                                            ? 'transparent'
                                            : `rgba(250, 204, 21, ${brightness * 0.2})`,
                                        boxShadow: isOff
                                            ? 'none'
                                            : `0 0 ${glowIntensity * 0.4}px ${glowIntensity * 0.2}px ${glowColor},
                                               inset 0 0 ${glowIntensity * 0.25}px ${glowColor}`
                                    }}
                                >
                                    <IoIosBulb
                                        size={48}
                                        className="transition-all duration-300"
                                        style={{
                                            color: isOff
                                                ? 'hsl(var(--muted-foreground))'
                                                : isCritical
                                                    ? '#ef4444'
                                                    : isOverVoltage
                                                        ? '#fbbf24'
                                                        : '#fbbf24',
                                            filter: isOff
                                                ? 'none'
                                                : `brightness(${1 + brightness * 0.5}) drop-shadow(0 0 ${glowIntensity * 0.15}px ${glowColor})`
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Status Badge */}
                            <div className="flex justify-center">
                                {isCritical ? (
                                    <Badge variant="destructive" className="text-xs gap-1">
                                        <MdWarning size={12} />
                                        CRITICAL!
                                    </Badge>
                                ) : isOverVoltage ? (
                                    <Badge className="text-xs gap-1 bg-yellow-500">
                                        <MdWarning size={12} />
                                        Overvoltage
                                    </Badge>
                                ) : isOff ? (
                                    <Badge variant="secondary" className="text-xs">
                                        Off
                                    </Badge>
                                ) : brightness < 0.5 ? (
                                    <Badge variant="outline" className="text-xs">
                                        Dim
                                    </Badge>
                                ) : brightness < 0.9 ? (
                                    <Badge className="text-xs bg-yellow-600">
                                        Normal
                                    </Badge>
                                ) : (
                                    <Badge className="text-xs bg-yellow-500">
                                        Bright
                                    </Badge>
                                )}
                            </div>

                            {/* Compact Rated Specs */}
                            <div className="text-center text-xs text-muted-foreground pt-1">
                                {ratedVoltage}V • {powerRating}W
                            </div>
                        </div>

                        <Handle
                            type="source"
                            position={Position.Bottom}
                            className="!bg-primary"
                        />
                    </Card>
                </TooltipTrigger>
                <TooltipContent side="right" className="space-y-2 min-w-[250px]">
                    <div className="font-semibold text-base border-b pb-1">Light Bulb</div>

                    {/* Rated Specifications */}
                    <div className="space-y-1">
                        <div className="text-xs font-semibold text-muted-foreground">Specifications</div>
                        <div className="grid grid-cols-2 gap-x-3 text-sm">
                            <div className="text-muted-foreground">Rated Voltage:</div>
                            <div className="font-medium text-right">{ratedVoltage}V</div>
                            <div className="text-muted-foreground">Power Rating:</div>
                            <div className="font-medium text-right">{powerRating}W</div>
                            <div className="text-muted-foreground">Resistance:</div>
                            <div className="font-medium text-right">{resistance.toFixed(1)}Ω</div>
                        </div>
                    </div>

                    {/* Calculated Values */}
                    {calculated && (
                        <div className="space-y-1 border-t pt-2">
                            <div className="text-xs font-semibold text-muted-foreground">Actual Operating Conditions</div>
                            <div className="grid grid-cols-2 gap-x-3 text-sm">
                                <div className="text-muted-foreground">Voltage:</div>
                                <div className={`font-medium text-right ${isOverVoltage ? 'text-yellow-500' : ''} ${isCritical ? 'text-destructive' : ''}`}>
                                    {voltage.toFixed(2)}V
                                </div>
                                <div className="text-muted-foreground">Current:</div>
                                <div className="font-medium text-right">{current.toFixed(3)}A</div>
                                <div className="text-muted-foreground">Power:</div>
                                <div className="font-medium text-right">{power.toFixed(3)}W</div>
                                <div className="text-muted-foreground">Brightness:</div>
                                <div className="font-medium text-right">{(brightness * 100).toFixed(0)}%</div>
                            </div>
                        </div>
                    )}

                    {/* Warnings */}
                    {isCritical && (
                        <div className="text-sm text-destructive font-semibold mt-2 p-2 bg-destructive/10 rounded border border-destructive">
                            ⚠ CRITICAL: Voltage exceeds safe limits! Bulb may burn out!
                        </div>
                    )}
                    {isOverVoltage && !isCritical && (
                        <div className="text-sm text-yellow-600 font-semibold mt-2 p-2 bg-yellow-500/10 rounded border border-yellow-500">
                            ⚠ Warning: Operating above rated voltage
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
