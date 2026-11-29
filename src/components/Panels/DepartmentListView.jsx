import React from 'react';
import {
  Building2,
  Users,
  Plus,
  Edit2,
  Trash2,
  Briefcase,
  CheckCircle,
  ExternalLink,
} from 'lucide-react';

export default function DepartmentListView({
  departments = [],
  roles = [],
  employees = [],
  onAddDepartment,
  onEditDepartment,
  onDeleteDepartment,
  onSelectDepartmentFilter,
  onAddRoleInDepartment,
  isReadOnly = false,
}) {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight font-heading">
            Departments & Divisions
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage functional divisions, departmental heads, and operational scopes for XPOOL
          </p>
        </div>

        {!isReadOnly && (
          <button
            onClick={onAddDepartment}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-500 text-slate-950 transition-all shadow-sm active:scale-95"
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>Add Department</span>
          </button>
        )}
      </div>

      {/* Grid of Department Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {departments.map((dept) => {
          const deptRoles = roles.filter((r) => r.department_id === dept.id);
          const filledCount = deptRoles.filter((r) => !r.is_vacant && r.employee_id).length;
          const vacantCount = deptRoles.length - filledCount;
          const headRole = roles.find((r) => r.id === dept.department_head_id);
          const headEmployee = headRole?.employee_id
            ? employees.find((e) => e.id === headRole.employee_id)
            : null;

          return (
            <div
              key={dept.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Top Accent Stripe */}
              <div
                className="absolute top-0 left-0 right-0 h-2"
                style={{ backgroundColor: dept.color || '#FFC400' }}
              />

              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold shadow-sm shrink-0"
                      style={{ backgroundColor: dept.color || '#FFC400' }}
                    >
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900 leading-tight group-hover:text-amber-600 transition-colors">
                        {dept.name}
                      </h3>
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        CODE: {dept.code || 'DEPT'}
                      </span>
                    </div>
                  </div>

                  {!isReadOnly && (
                    <button
                      onClick={() => onEditDepartment && onEditDepartment(dept)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                      title="Edit Department"
                    >
                      <Edit2 size={14} />
                    </button>
                  )}
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                  {dept.description || 'Departmental team responsible for specialized business workflows.'}
                </p>

                {/* Head of Department */}
                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100 mb-4">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Department Leadership
                  </div>
                  {headRole ? (
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 font-bold text-[10px] flex items-center justify-center">
                        {headEmployee ? headEmployee.full_name[0] : 'H'}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-slate-800 truncate block">
                          {headRole.title}
                        </span>
                        <span className="text-[10px] text-slate-500 truncate block">
                          {headEmployee ? headEmployee.full_name : 'Position Vacant'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400 italic">No designated head assigned</span>
                  )}
                </div>
              </div>

              {/* Bottom Metrics & Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Total</span>
                    <strong className="text-slate-900 font-bold">{deptRoles.length}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-emerald-600 block">Filled</span>
                    <strong className="text-emerald-700 font-bold">{filledCount}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-amber-600 block">Vacant</span>
                    <strong className="text-amber-700 font-bold">{vacantCount}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onSelectDepartmentFilter && onSelectDepartmentFilter(dept.id)}
                    className="px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                    title="View in Chart"
                  >
                    View Chart
                  </button>

                  {!isReadOnly && (
                    <button
                      onClick={() => onAddRoleInDepartment && onAddRoleInDepartment(dept.id)}
                      className="p-1 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors"
                      title="Add role in this department"
                    >
                      <Plus size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
