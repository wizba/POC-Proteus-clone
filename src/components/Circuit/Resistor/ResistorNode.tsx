import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { GiElectricalResistance } from 'react-icons/gi'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../../ui/tooltip'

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
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Card style={{display:"block"}} className="relative flex-none transition-all p-2 duration-300 ease-in-out gap-4 cursor-pointer">
            <Handle
              type="target"
              position={Position.Left}
              className="!bg-primary"
            />

            
              <div className={`
                p-3 rounded-full transition-colors
                ${isActive ? 'bg-primary/10' : 'bg-muted'}
              `}>
                <GiElectricalResistance
                  className={`transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
                  size={30}
                />
              </div>
              {isActive && (
                <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.8)]" />
              )}
           
           
              {/* <h6 className="text-base text-left font-semibold text-card-foreground mb-1">Resistor</h6> */}
              <p className="text-xs text-center">{data.resistance}Ω</p>
        

            <Handle
              type="source"
              position={Position.Right}
              className="!bg-primary"
            />
          </Card>
        </TooltipTrigger>
        <TooltipContent side="top" className="space-y-1">
          <div className="font-semibold">Resistor Details</div>
          <div className="text-sm">Resistance: {data.resistance}Ω</div>
          {data.calculated && data.voltage !== undefined && (
            <div className="text-sm">Voltage Drop: {data.voltage.toFixed(2)}V</div>
          )}
          {data.calculated && data.power !== undefined && (
            <div className="text-sm">Power: {data.power.toFixed(3)}W</div>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
