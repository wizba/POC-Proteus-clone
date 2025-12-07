import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { IoBatteryChargingOutline } from 'react-icons/io5'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../../ui/tooltip'

interface BatteryNodeProps {
  data: {
    voltage: number
    current?: number
    calculated?: boolean
  }
}

export function BatteryNode({ data }: BatteryNodeProps) {
  const isActive = data.calculated && data.current !== undefined && data.current > 0

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Card className="relative transition-all p-2 duration-300 ease-in-out gap-4 cursor-pointer">
            <div className="flex items-start">
              <div className={`
                p-3 rounded-full transition-colors
                ${isActive ? 'bg-primary/10' : 'bg-muted'}
              `}>
                <IoBatteryChargingOutline
                  className={`transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
                  size={30}
                />
              </div>
              {isActive && (
                <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.8)]" />
              )}
            </div>

            {/* <div className="space-y-1">
              <p className="text-sm text-left">{data.voltage}V</p>
            </div> */}

            <Handle
              type="source"
              position={Position.Right}
              className="!bg-primary"
            />
          </Card>
        </TooltipTrigger>
        <TooltipContent side="top" className="space-y-1">
          <div className="font-semibold">Battery Details</div>
          <div className="text-sm">Voltage: {data.voltage}V</div>
          {data.calculated && data.current !== undefined && (
            <div className="text-sm">Current: {data.current.toFixed(3)}A</div>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
