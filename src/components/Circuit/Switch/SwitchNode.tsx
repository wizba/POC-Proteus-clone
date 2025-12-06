import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { LiaPowerOffSolid } from 'react-icons/lia'
import { useState } from 'react'

interface SwitchNodeProps {
  data: {
    closed?: boolean
    onToggle?: (closed: boolean) => void
  }
}

export function SwitchNode({ data }: SwitchNodeProps) {
  const [isClosed, setIsClosed] = useState(data.closed ?? true)

  const handleToggle = (checked: boolean) => {
    setIsClosed(checked)
    data.onToggle?.(checked)
  }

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
          ${isClosed ? 'bg-primary/10' : 'bg-muted'}
        `}>
          <LiaPowerOffSolid
            className={`transition-colors ${isClosed ? 'text-primary' : 'text-muted-foreground'}`}
            size={30}
          />
        </div>
        {isClosed && (
          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.8)]" />
        )}
      </div>

      <div className="space-y-1">
        <h6 className="text-base text-left font-semibold text-card-foreground mb-1">Switch</h6>
        <p className="text-sm text-left">{isClosed ? 'Closed' : 'Open'}</p>
      </div>

      <div className="flex items-center space-x-2 pt-1">
        <Switch
          id="switch-status"
          checked={isClosed}
          onCheckedChange={handleToggle}
        />
        <Label htmlFor="switch-status" className="text-xs text-muted-foreground">
          {isClosed ? 'On' : 'Off'}
        </Label>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-primary"
      />
    </Card>
  )
}