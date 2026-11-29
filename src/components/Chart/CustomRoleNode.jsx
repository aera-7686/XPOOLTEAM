import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Edit2, Trash2 } from 'lucide-react';

const CustomRoleNode = ({ data, selected }) => {
  const {
    role,
    onSelectRole,
    onEditRole,
    onDeleteRole,
    isReadOnly = false,
  } = data;

  const isFounder =
    role.category === 'Founder' ||
    role.title?.toUpperCase().includes('FOUNDER');

  return (
    <div
      onClick={() => onSelectRole && onSelectRole(role)}
      className={`relative w-[260px] min-h-[62px] bg-white rounded-2xl transition-all duration-150 cursor-pointer select-none border group ${
        selected
          ? 'ring-2 ring-amber-400 ring-offset-2 border-amber-400 shadow-xl shadow-amber-400/25'
          : 'border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-md'
      }`}
      style={{
        boxShadow: selected
          ? '0 10px 25px -5px rgba(255, 196, 0, 0.25), 0 8px 10px -6px rgba(0, 0, 0, 0.05)'
          : '0 2px 8px 0 rgba(0, 0, 0, 0.04)',
      }}
    >
      {/* Target Handle (Top - Connect from parent) */}
      <Handle
        type="target"
        position={Position.Top}
        id="target"
        isConnectable={!isReadOnly}
        className={`!w-3.5 !h-3.5 !-top-2 !bg-amber-400 !border-2 !border-slate-900 transition-transform ${
          !isReadOnly ? 'hover:!scale-125 cursor-crosshair' : 'pointer-events-none'
        }`}
      />

      {/* Top Accent Line */}
      <div
        className={`h-1.5 rounded-t-2xl ${
          isFounder
            ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600'
            : 'bg-slate-900'
        }`}
      />

      {/* Quick Edit/Delete on Hover (Absolute top-right to preserve full text width) */}
      {!isReadOnly && (
        <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-20 bg-white/95 backdrop-blur-xs p-1 rounded-lg border border-slate-200 shadow-xs">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEditRole && onEditRole(role);
            }}
            className="p-1 rounded-md text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Edit Role Title"
          >
            <Edit2 size={12} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDeleteRole && onDeleteRole(role.id);
            }}
            className="p-1 rounded-md text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Delete Container"
          >
            <Trash2 size={12} />
          </button>
        </div>
      )}

      {/* Container Content: FULL ROLE TITLE WITH ZERO TRUNCATION */}
      <div className="px-3.5 py-3 flex items-center justify-center min-h-[54px] text-center">
        <h3
          className="text-xs sm:text-sm font-black text-slate-900 leading-snug uppercase tracking-tight text-center break-words whitespace-normal w-full"
          title={role.title}
        >
          {role.title}
        </h3>
      </div>

      {/* Source Handle (Bottom - Connect to many subordinate roles) */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="source"
        isConnectable={!isReadOnly}
        className={`!w-3.5 !h-3.5 !-bottom-2 !bg-amber-400 !border-2 !border-slate-900 transition-transform ${
          !isReadOnly ? 'hover:!scale-125 cursor-crosshair' : 'pointer-events-none'
        }`}
      />
    </div>
  );
};

export default memo(CustomRoleNode);
