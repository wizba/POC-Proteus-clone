import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { PiLightbulbFilament } from 'react-icons/pi'

interface LedNodeProps {
  data: {
    forwardVoltage: number
    current?: number
    power?: number
    calculated?: boolean
  }
}

export function LedNode({ data }: LedNodeProps) {
  const isActive = data.calculated && data.current !== undefined && data.current > 0

  return (
    <Card className="relative w-[100px] transition-all p-2 duration-300 ease-in-out gap-4">
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-primary"
      />

      <div className="flex items-start">
        <div className={`
          p-3 rounded-full transition-colors
          ${isActive ? 'bg-primary/10' : 'bg-muted'}
        `}>
          <PiLightbulbFilament
            className={`transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
            size={30}
          />
        </div>
        {isActive && (
          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.8)]" />
        )}
      </div>

      <div className="space-y-1">
        <h6 className="text-base text-left font-semibold text-card-foreground mb-1">LED</h6>
        <p className="text-sm text-left">{data.forwardVoltage}V</p>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-primary"
      />
    </Card>
  )
}
