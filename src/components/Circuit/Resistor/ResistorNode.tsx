import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { GiElectricalResistance } from 'react-icons/gi'

interface ResistorNodeProps {
  data: {
    resistance: number
    voltage?: number
    power?: number
    calculated?: boolean
  }
}

export function ResistorNode({ data }: ResistorNodeProps) {
  const isActive = data.calculated && data.voltage !== undefined

  return (
    <Card className="relative transition-all p-2 duration-300 ease-in-out gap-4">
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-primary"
      />

      <div className="flex items-start ">
        <div className={`
          p-3 rounded-full transition-colors
          ${isActive ? 'bg-primary/10' : 'bg-muted'}
        `}>
          <GiElectricalResistance  
            className={`transition-colors  ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
            size={30}
          />
        </div>
        {isActive && (
          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.8)]" />
        )}
      </div>

      <div className="space-y-1">
        {/* <h6 className="text-base text-left font-semibold text-card-foreground mb-1">Resistor</h6> */}
        <p className="text-sm text-left">{data.resistance}Ω</p>
      </div>


      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-primary"
      />
    </Card>
  )
}
