import React, { useState } from 'react';
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath } from '@xyflow/react';
import { X } from 'lucide-react';

const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  selected,
  data,
}) => {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 14,
  });

  const [isHovered, setIsHovered] = useState(false);
  const onEdgeDisconnect = data?.onDisconnect;
  const isReadOnly = Boolean(data?.isReadOnly);

  const isActive = !isReadOnly && (selected || isHovered);

  return (
    <>
      {/* Hit-area path for hovering and clicking (only interactive when editing) */}
      {!isReadOnly && (
        <path
          d={edgePath}
          fill="none"
          stroke="transparent"
          strokeWidth={28}
          className="cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        />
      )}

      {/* Visible Edge Line */}
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          stroke: isActive ? '#EF4444' : '#475569',
          strokeWidth: isActive ? 3.5 : 2.5,
          transition: 'stroke 0.15s, stroke-width 0.15s',
        }}
      />

      {/* Interactive Delete Connection Button in Center of Line (Only in Edit Mode) */}
      {!isReadOnly && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
            }}
            className="nodrag nopan z-30"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (onEdgeDisconnect) {
                  onEdgeDisconnect(id);
                }
              }}
              className={`flex items-center gap-1 rounded-full transition-all duration-150 cursor-pointer border-2 border-white shadow-md active:scale-90 ${
                isActive
                  ? 'px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white scale-110 shadow-red-500/40 ring-2 ring-red-400'
                  : 'w-6 h-6 bg-slate-700 hover:bg-red-600 text-white justify-center opacity-85 hover:opacity-100'
              }`}
              title="Click to delete this connection"
            >
              <X size={12} strokeWidth={3} />
              {isActive && (
                <span className="text-[10px] font-black tracking-tight leading-none uppercase">
                  Delete
                </span>
              )}
            </button>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

export default CustomEdge;
