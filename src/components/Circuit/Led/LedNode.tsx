import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { PiLightbulbFilament } from 'react-icons/pi'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../../ui/tooltip'
import styles from "./output.module.css";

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
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Card className="relative transition-all p-2 duration-300 ease-in-out gap-4 cursor-pointer">
            <Handle
              type="target"
              position={Position.Left}
              className={`!bg-primary`}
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
            <Handle
              type="source"
              position={Position.Right}
              className={`!bg-primary`}
            />
          </Card>
        </TooltipTrigger>
        <TooltipContent side="top" className="space-y-1">
          <div className="font-semibold">LED Details</div>
          <div className="text-sm">Forward Voltage: {data.forwardVoltage}V</div>
          {data.calculated && data.current !== undefined && (
            <div className="text-sm">Current: {data.current.toFixed(3)}A</div>
          )}
          {data.calculated && data.power !== undefined && (
            <div className="text-sm">Power: {data.power.toFixed(3)}W</div>
          )}

        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
