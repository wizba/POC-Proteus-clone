import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { IoCalculator } from 'react-icons/io5'
import { MdCheckCircle, MdWarning, MdDangerous } from 'react-icons/md'
import { BsLightningChargeFill } from 'react-icons/bs'
import { MathJax } from 'better-react-mathjax'

interface CircuitAnalysisPanelProps {
  circuitState: {
    hasSwitch: boolean
    switchClosed?: boolean
    batteryVoltage: number
    totalResistance: number
    ledForwardVoltage: number
    current?: number
    voltageAcrossResistor?: number
    voltageAcrossLED?: number
    powerResistor?: number
    powerLED?: number
    powerBattery?: number
    kvlEquation?: string
    ohmsLawSteps?: string[]
    resistors?: Array<{ id: string; resistance: number; voltage: number; power: number }>
    lightBulbs?: Array<{ id: string; resistance: number; voltage: number; power: number; current: number; ratedVoltage: number; powerRating: number }>
  }
}

export function CircuitAnalysisPanel({ circuitState }: CircuitAnalysisPanelProps) {
  const {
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
    kvlEquation,
    ohmsLawSteps,
    resistors,
    lightBulbs,
  } = circuitState

  // Determine circuit status
  const isCircuitActive = hasSwitch ? switchClosed : true
  const circuitStatus = isCircuitActive ? 'Active' : 'Open'
  const statusVariant = isCircuitActive ? 'default' : 'secondary'

  // Safety checks
  const isSafe = current !== undefined && current < 0.1 // 100mA max for safety
  const hasShortCircuit = current !== undefined && current > 1 // >1A indicates short

  return (
    <div className="w-80 h-full border-l border-border bg-background p-4 overflow-y-auto">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center gap-2">
          <IoCalculator className="text-primary" size={24} />
          <h2 className="text-lg font-semibold">Circuit Analysis</h2>
        </div>

        <Separator />

        {/* Circuit Status */}
        <Card className="p-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Status</span>
              <Badge variant={statusVariant}>{circuitStatus}</Badge>
            </div>
            {hasSwitch && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <BsLightningChargeFill size={12} />
                <span>Switch: {switchClosed ? 'Closed' : 'Open'}</span>
              </div>
            )}
            {!hasSwitch && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <BsLightningChargeFill size={12} />
                <span>Direct connection</span>
              </div>
            )}
          </div>
        </Card>

        <Separator />

        {/* Circuit Parameters */}
        <div>
          <h3 className="text-sm font-semibold mb-2">Circuit Parameters</h3>
          <Card className="p-3">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Battery Voltage</span>
                <span className="font-medium">{batteryVoltage}V</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">LED Forward V</span>
                <span className="font-medium">{ledForwardVoltage}V</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Resistance</span>
                <span className="font-medium">{totalResistance}Ω</span>
              </div>
            </div>
          </Card>
        </div>

        <Separator />

        {/* Calculated Values */}
        {current !== undefined && (
          <>
            <div>
              <h3 className="text-sm font-semibold mb-2">Calculated Values</h3>
              <Card className="p-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current</span>
                    <span className="font-medium">{current.toFixed(3)}A</span>
                  </div>
                  {voltageAcrossResistor !== undefined && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">V (Resistor)</span>
                      <span className="font-medium">{voltageAcrossResistor.toFixed(2)}V</span>
                    </div>
                  )}
                  {voltageAcrossLED !== undefined && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">V (LED)</span>
                      <span className="font-medium">{voltageAcrossLED.toFixed(2)}V</span>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            {/* Individual Resistor Values */}
            {resistors && resistors.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-2">Resistor Details</h3>
                <Card className="p-3">
                  <div className="space-y-3">
                    {resistors.map((r, i) => (
                      <div key={r.id} className="space-y-1">
                        <div className="text-xs font-medium text-primary">Resistor {i + 1}</div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">R:</span>
                            <span>{r.resistance}Ω</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">I:</span>
                            <span>{((r as any).current || 0).toFixed(3)}A</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">V:</span>
                            <span>{r.voltage.toFixed(2)}V</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">P:</span>
                            <span>{r.power.toFixed(3)}W</span>
                          </div>
                        </div>
                        {i < resistors.length - 1 && <Separator className="mt-2" />}
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {/* Light Bulb Details */}
            {lightBulbs && lightBulbs.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-2">Light Bulb Details</h3>
                <Card className="p-3">
                  <div className="space-y-3">
                    {lightBulbs.map((bulb, i) => {
                      const brightnessPercent = bulb.ratedVoltage > 0 ? (bulb.voltage / bulb.ratedVoltage) * 100 : 0
                      const isOverVoltage = bulb.voltage > bulb.ratedVoltage * 1.2
                      const isCritical = bulb.voltage > bulb.ratedVoltage * 1.5

                      return (
                        <div key={bulb.id} className="space-y-1">
                          <div className="text-xs font-medium text-yellow-600">Bulb {i + 1} ({bulb.ratedVoltage}V, {bulb.powerRating}W)</div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">R:</span>
                              <span>{bulb.resistance.toFixed(1)}Ω</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">I:</span>
                              <span>{bulb.current.toFixed(3)}A</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">V:</span>
                              <span className={isCritical ? 'text-destructive font-semibold' : isOverVoltage ? 'text-yellow-500 font-semibold' : ''}>
                                {bulb.voltage.toFixed(2)}V
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">P:</span>
                              <span>{bulb.power.toFixed(3)}W</span>
                            </div>
                            <div className="flex justify-between col-span-2">
                              <span className="text-muted-foreground">Brightness:</span>
                              <span className="font-medium">{brightnessPercent.toFixed(0)}%</span>
                            </div>
                          </div>
                          {(isOverVoltage || isCritical) && (
                            <div className={`text-xs mt-1 p-1 rounded ${isCritical ? 'bg-destructive/10 text-destructive' : 'bg-yellow-500/10 text-yellow-600'}`}>
                              ⚠ {isCritical ? 'Critical overvoltage!' : 'Above rated voltage'}
                            </div>
                          )}
                          {i < lightBulbs.length - 1 && <Separator className="mt-2" />}
                        </div>
                      )
                    })}
                  </div>
                </Card>
              </div>
            )}

            <Separator />

            {/* Power Dissipation */}
            <div>
              <h3 className="text-sm font-semibold mb-2">Power Dissipation</h3>
              <Card className="p-3">
                <div className="space-y-2 text-sm">
                  {powerBattery !== undefined && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Battery</span>
                      <span className="font-medium">{powerBattery.toFixed(3)}W</span>
                    </div>
                  )}
                  {powerResistor !== undefined && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Resistor</span>
                      <span className="font-medium">{powerResistor.toFixed(3)}W</span>
                    </div>
                  )}
                  {powerLED !== undefined && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">LED</span>
                      <span className="font-medium">{powerLED.toFixed(3)}W</span>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            <Separator />

            {/* Safety Status */}
            <div>
              <h3 className="text-sm font-semibold mb-2">Safety Status</h3>
              {hasShortCircuit ? (
                <Card className="p-3 border-destructive">
                  <div className="flex items-center gap-2 text-destructive">
                    <MdDangerous size={20} />
                    <div>
                      <div className="font-semibold text-sm">Short Circuit!</div>
                      <div className="text-xs">Current exceeds safe limits</div>
                    </div>
                  </div>
                </Card>
              ) : !isSafe ? (
                <Card className="p-3 border-yellow-500">
                  <div className="flex items-center gap-2 text-yellow-500">
                    <MdWarning size={20} />
                    <div>
                      <div className="font-semibold text-sm">High Current</div>
                      <div className="text-xs">Monitor component temperature</div>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card className="p-3 border-primary">
                  <div className="flex items-center gap-2 text-primary">
                    <MdCheckCircle size={20} />
                    <div>
                      <div className="font-semibold text-sm">Operating Safely</div>
                      <div className="text-xs">All parameters within limits</div>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
