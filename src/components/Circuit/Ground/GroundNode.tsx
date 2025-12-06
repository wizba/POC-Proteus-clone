import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { TbCircuitGround } from "react-icons/tb";

interface GroundNodeProps {
  data?: {
    calculated?: boolean
  }
}

export function GroundNode({ data }: GroundNodeProps) {
  return (
    <Card className="relative  transition-all p-2 duration-300 ease-in-out gap-4">
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-primary"
      />

      <div className="flex items-start">
        <div className="p-3 rounded-full transition-colors bg-muted">
          <TbCircuitGround 
            className="transition-colors text-muted-foreground"
            size={30}
          />
        </div>
      </div>
    </Card>
  )
}
