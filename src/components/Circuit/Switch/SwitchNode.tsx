import { Handle, Position } from '@xyflow/react'
import { Card } from '../../ui/card'
import { LiaPowerOffSolid } from 'react-icons/lia'
import { useEffect, useState } from 'react'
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

    // Sync with external data changes
    useEffect(() => {
        (()=>setIsClosed(data.closed ?? true))()
    }, [data.closed])

    const handleToggle = () => {
        const newState = !isClosed
        setIsClosed(newState)
        data.onToggle?.(newState)
    }

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Card
                        onClick={handleToggle}
                        className={`
                            relative transition-all p-2 duration-300 ease-in-out cursor-pointer
                            ${isClosed
                                ? 'bg-primary/5 border-primary/50 hover:bg-primary/10'
                                : 'bg-destructive/5 border-destructive/50 hover:bg-destructive/10'
                            }
                        `}
                    >
                        <Handle
                            type="target"
                            position={Position.Left}
                            className="!bg-primary"
                        />

                        <div className={`
                            p-3 rounded-full transition-colors
                            ${isClosed ? 'bg-primary/20' : 'bg-destructive/20'}
                        `}>
                            <LiaPowerOffSolid
                                className={`transition-colors ${isClosed ? 'text-primary' : 'text-destructive'}`}
                                size={30}
                            />
                        </div>

                        <Handle
                            type="source"
                            position={Position.Right}
                            className="!bg-primary"
                        />
                    </Card>
                </TooltipTrigger>
                <TooltipContent side="top" className="space-y-1">
                    <div className="font-semibold">Switch</div>
                    <div className="text-sm">Status: {isClosed ? 'Closed (On)' : 'Open (Off)'}</div>
                    <div className="text-sm text-muted-foreground">
                        {isClosed ? 'Current can flow' : 'Circuit is broken'}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                        Click to toggle
                    </div>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}