import { Handle, Position } from '@xyflow/react'

export function JunctionNode() {
  // Smaller, more subtle handle styles
  const targetHandleClass = "!bg-chart-1 !w-1.5 !h-1.5 !rounded-sm !border !border-background hover:!scale-110 !transition-transform"
  const sourceHandleClass = "!bg-chart-2 !w-1.5 !h-1.5 !rounded-full !border !border-background hover:!scale-110 !transition-transform"

  return (
    <div className="relative flex items-center justify-center">
      {/* Top handles */}
      <Handle
        type="target"
        position={Position.Top}
        id="in-top"
        className={`${targetHandleClass} !-top-1 !left-[calc(50%-4px)]`}
      />
      <Handle
        type="source"
        position={Position.Top}
        id="out-top"
        className={`${sourceHandleClass} !-top-1 !left-[calc(50%+4px)]`}
      />

      {/* Left handles */}
      <Handle
        type="target"
        position={Position.Left}
        id="in-left"
        className={`${targetHandleClass} !-left-1 !top-[calc(50%-4px)]`}
      />
      <Handle
        type="source"
        position={Position.Left}
        id="out-left"
        className={`${sourceHandleClass} !-left-1 !top-[calc(50%+4px)]`}
      />

      {/* Junction dot - smaller, cleaner design */}
      <div
        className="w-3 h-3 rounded-full bg-gradient-to-br from-chart-1 to-chart-2 border border-background shadow-md hover:shadow-lg hover:scale-110 transition-all cursor-grab active:cursor-grabbing"
        title="Junction"
      />

      {/* Right handles */}
      <Handle
        type="target"
        position={Position.Right}
        id="in-right"
        className={`${targetHandleClass} !-right-1 !top-[calc(50%-4px)]`}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="out-right"
        className={`${sourceHandleClass} !-right-1 !top-[calc(50%+4px)]`}
      />

      {/* Bottom handles */}
      <Handle
        type="target"
        position={Position.Bottom}
        id="in-bottom"
        className={`${targetHandleClass} !-bottom-1 !left-[calc(50%-4px)]`}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="out-bottom"
        className={`${sourceHandleClass} !-bottom-1 !left-[calc(50%+4px)]`}
      />
    </div>
  )
}
