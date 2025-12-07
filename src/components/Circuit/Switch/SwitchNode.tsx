import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { Switch } from '@/components/ui/switch'
import { LiaPowerOffSolid } from 'react-icons/lia'
import { useState } from 'react'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '../../ui/tooltip'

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
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Card style={{ display: "block" }} className="relative transition-all p-2 duration-300 ease-in-out gap-4 cursor-pointer">
                        <Handle
                            type="target"
                            position={Position.Left}
                            className="!bg-primary"
                        />


                        <div className={`
                p-3 rounded-full transition-colors
                ${isClosed ? 'bg-primary/10' : 'bg-muted'}
              `}>
                            <LiaPowerOffSolid
                                className={`transition-colors ${isClosed ? 'text-primary' : 'text-muted-foreground'}`}
                                size={30}
                            />
                        </div>

                        {/* <div className="flex justify-center pt-1">
                            <Switch
                                id="switch-status"
                                checked={isClosed}
                                onCheckedChange={handleToggle}
                            />

                        </div> */}

                        <Handle
                            type="source"
                            position={Position.Right}
                            className="!bg-primary"
                        />
                    </Card>
                </TooltipTrigger>
                <TooltipContent side="top" className="space-y-1">
                    <div className="font-semibold">Switch Details</div>
                    <div className="text-sm">Status: {isClosed ? 'Closed (On)' : 'Open (Off)'}</div>
                    <div className="text-sm text-muted-foreground">
                        {isClosed ? 'Current can flow' : 'Circuit is broken'}
                    </div>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}