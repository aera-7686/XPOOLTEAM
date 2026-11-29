import React, { useState } from 'react';
import {
  Briefcase,
  Search,
  Plus,
  Edit2,
  Trash2,
  Copy,
  UserCheck,
  UserX,
  Shield,
  Crown,
  Building2,
  CheckCircle,
} from 'lucide-react';
import { CATEGORY_COLORS } from '../../config/constants';
import { isProtectedRole } from '../../services/organizationService';

export default function RoleListView({
  roles = [],
  departments = [],
  employees = [],
  onAddRole,
  onEditRole,
  onDeleteRole,
  onDuplicateRole,
  onAssignEmployee,
  onVacateRole,
  onSelectRole,
  isReadOnly = false,
}) {
  const [localSearch, setLocalSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');

  const filteredRoles = roles.filter((r) => {
    if (selectedDept !== 'ALL' && r.department_id !== selectedDept) return false;
    if (!localSearch.trim()) return true;

    const q = localSearch.toLowerCase();
    const emp = employees.find((e) => e.id === r.employee_id);
    const dept = departments.find((d) => d.id === r.department_id);

    return (
      r.title.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      emp?.full_name?.toLowerCase().includes(q) ||
      dept?.name?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Banner & Search */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight font-heading">
            Roles & Positions Management
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Full inventory of designated positions, reporting managers, and vacancy states
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Filter roles or persons..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
            />
          </div>

          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="ALL">All Departments</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>

          {!isReadOnly && (
            <button
              onClick={onAddRole}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-500 text-slate-950 transition-all shadow-sm active:scale-95"
            >
              <Plus size={15} strokeWidth={2.5} />
              <span>Add Role</span>
            </button>
          )}
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200/80 text-slate-500 uppercase tracking-wider font-extrabold text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Position Title</th>
                <th className="px-5 py-3.5">Department</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Reports To</th>
                <th className="px-5 py-3.5">Assigned Employee</th>
                <th className="px-5 py-3.5">Status</th>
                {!isReadOnly && <th className="px-5 py-3.5 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredRoles.map((role) => {
                const dept = departments.find((d) => d.id === role.department_id);
                const emp = employees.find((e) => e.id === role.employee_id);
                const manager = roles.find((r) => r.id === role.parent_role_id);
                const isProtected = isProtectedRole(role);
                const isVacant = role.is_vacant || !emp;
                const catStyle = CATEGORY_COLORS[role.category] || CATEGORY_COLORS['Junior Executive'];

                return (
                  <tr
                    key={role.id}
                    onClick={() => onSelectRole && onSelectRole(role)}
                    className="hover:bg-amber-50/30 transition-colors cursor-pointer group"
                  >
                    {/* Title */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        {role.category === 'Founder' && <Crown size={14} className="text-amber-500 shrink-0" />}
                        {role.category === 'Board' && <Shield size={14} className="text-purple-500 shrink-0" />}
                        <span className="font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                          {role.title}
                        </span>
                      </div>
                    </td>

                    {/* Department */}
                    <td className="px-5 py-3.5">
                      {dept ? (
                        <span
                          className="px-2.5 py-1 rounded-full text-[11px] font-semibold text-slate-800"
                          style={{ backgroundColor: `${dept.color || '#FFC400'}20` }}
                        >
                          {dept.name}
                        </span>
                      ) : (
                        <span className="text-slate-400 italic">Executive Board</span>
                      )}
                    </td>

                    {/* Category */}
                    <td className="px-5 py-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${catStyle.badge}`}>
                        {role.category}
                      </span>
                    </td>

                    {/* Manager */}
                    <td className="px-5 py-3.5 text-slate-600">
                      {manager ? (
                        <span className="font-semibold text-slate-800">{manager.title}</span>
                      ) : (
                        <span className="text-slate-400 italic">None (Top-Level)</span>
                      )}
                    </td>

                    {/* Assigned Employee */}
                    <td className="px-5 py-3.5">
                      {isVacant ? (
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800 font-black text-[10px] uppercase tracking-wider border border-amber-300">
                          Vacant Position
                        </span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 font-bold text-[10px] flex items-center justify-center">
                            {emp.full_name[0]}
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block leading-none">
                              {emp.full_name}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {emp.employee_code}
                            </span>
                          </div>
                        </div>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          role.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {role.status || 'Active'}
                      </span>
                    </td>

                    {/* Actions */}
                    {!isReadOnly && (
                      <td className="px-5 py-3.5 text-right">
                        <div
                          className="flex items-center justify-end gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => onAssignEmployee && onAssignEmployee(role)}
                            className="p-1.5 text-slate-600 hover:text-amber-600 hover:bg-slate-100 rounded-lg transition-colors"
                            title={isVacant ? 'Assign Employee' : 'Reassign Employee'}
                          >
                            <UserCheck size={14} />
                          </button>

                          <button
                            onClick={() => onEditRole && onEditRole(role)}
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Edit Role"
                          >
                            <Edit2 size={14} />
                          </button>

                          <button
                            onClick={() => onDuplicateRole && onDuplicateRole(role.id)}
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Duplicate Role"
                          >
                            <Copy size={14} />
                          </button>

                          {!isProtected && (
                            <button
                              onClick={() => {
                                if (window.confirm(`Delete position "${role.title}"? Subordinates will be re-assigned.`)) {
                                  onDeleteRole(role.id);
                                }
                              }}
                              className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Role"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
