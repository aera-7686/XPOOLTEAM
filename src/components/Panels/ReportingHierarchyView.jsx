import React, { useState } from 'react';
import {
  GitFork,
  ChevronRight,
  ChevronDown,
  User,
  Users,
  Shield,
  Crown,
  Briefcase,
  ExternalLink,
} from 'lucide-react';
import { CATEGORY_COLORS } from '../../config/constants';

function TreeNode({
  role,
  roles,
  employees,
  departments,
  onSelectRole,
  level = 0,
}) {
  const [isOpen, setIsOpen] = useState(true);

  const emp = employees.find((e) => e.id === role.employee_id);
  const dept = departments.find((d) => d.id === role.department_id);
  const children = roles.filter((r) => r.parent_role_id === role.id);
  const hasChildren = children.length > 0;
  const isVacant = role.is_vacant || !emp;

  const isFounder = role.category === 'Founder';
  const isBoard = role.category === 'Board';
  const catStyle = CATEGORY_COLORS[role.category] || CATEGORY_COLORS['Junior Executive'];

  return (
    <div className="select-none">
      <div
        className={`flex items-center gap-2 py-2 px-3 rounded-2xl hover:bg-amber-50/50 transition-colors group cursor-pointer border border-transparent hover:border-slate-200 ${
          level === 0 ? 'bg-slate-50/90 font-bold' : ''
        }`}
        style={{ marginLeft: `${level * 24}px` }}
        onClick={() => onSelectRole && onSelectRole(role)}
      >
        {/* Expand / Collapse Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
          className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
            hasChildren
              ? 'hover:bg-slate-200 text-slate-600'
              : 'opacity-0 cursor-default'
          }`}
        >
          {hasChildren && (isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />)}
        </button>

        {/* Category Icon */}
        <div className="shrink-0">
          {isFounder ? (
            <Crown size={15} className="text-amber-500" />
          ) : isBoard ? (
            <Shield size={15} className="text-purple-500" />
          ) : (
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: dept?.color || '#94A3B8' }}
            />
          )}
        </div>

        {/* Title & Employee */}
        <div className="flex-1 flex items-center justify-between gap-3 overflow-hidden">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors truncate">
              {role.title}
            </span>
            <span className="text-xs text-slate-500 truncate">
              — {isVacant ? <em className="text-amber-700">Vacant</em> : emp?.full_name}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${catStyle.badge}`}>
              {role.category}
            </span>
            {dept && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                {dept.code || dept.name}
              </span>
            )}
            {hasChildren && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-800">
                {children.length} {children.length === 1 ? 'report' : 'reports'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Children list */}
      {hasChildren && isOpen && (
        <div className="space-y-1 mt-1 border-l border-slate-200 ml-5 pl-1">
          {children.map((childRole) => (
            <TreeNode
              key={childRole.id}
              role={childRole}
              roles={roles}
              employees={employees}
              departments={departments}
              onSelectRole={onSelectRole}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ReportingHierarchyView({
  roles = [],
  employees = [],
  departments = [],
  onSelectRole,
}) {
  // Find root roles (roles without parent)
  const rootRoles = roles.filter((r) => !r.parent_role_id);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight font-heading">
            Reporting Structure & Hierarchy Tree
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Hierarchical outline of executive chain-of-command, direct reports, and branch structures
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-2">
        {rootRoles.map((rootRole) => (
          <TreeNode
            key={rootRole.id}
            role={rootRole}
            roles={roles}
            employees={employees}
            departments={departments}
            onSelectRole={onSelectRole}
            level={0}
          />
        ))}
      </div>
    </div>
  );
}
