import React, { useState } from 'react';
import {
  Users,
  Search,
  Plus,
  Edit2,
  Mail,
  Phone,
  Briefcase,
  Calendar,
  CheckCircle,
  Building2,
  UserCheck,
} from 'lucide-react';

export default function EmployeeListView({
  employees = [],
  roles = [],
  departments = [],
  onAddEmployee,
  onEditEmployee,
  onSelectEmployee,
  isReadOnly = false,
}) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const filteredEmployees = employees.filter((emp) => {
    if (filterStatus !== 'ALL' && emp.employment_status !== filterStatus) return false;
    if (!search.trim()) return true;

    const q = search.toLowerCase();
    const assignedRoles = roles.filter((r) => r.employee_id === emp.id);
    const roleTitles = assignedRoles.map((r) => r.title.toLowerCase()).join(' ');

    return (
      emp.full_name.toLowerCase().includes(q) ||
      emp.email.toLowerCase().includes(q) ||
      emp.employee_code.toLowerCase().includes(q) ||
      roleTitles.includes(q)
    );
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight font-heading">
            Talent & Employee Directory
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Registered team members, employment statuses, and allocated organizational positions
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, code..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="ALL">All Statuses</option>
            <option value="Active">Active</option>
            <option value="On-Leave">On-Leave</option>
            <option value="Probation">Probation</option>
            <option value="Terminated">Terminated</option>
          </select>

          {!isReadOnly && (
            <button
              onClick={onAddEmployee}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-500 text-slate-950 transition-all shadow-sm active:scale-95"
            >
              <Plus size={15} strokeWidth={2.5} />
              <span>Register Employee</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid of Employee Profiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredEmployees.map((emp) => {
          const assignedRoles = roles.filter((r) => r.employee_id === emp.id);

          return (
            <div
              key={emp.id}
              onClick={() => onSelectEmployee && onSelectEmployee(emp)}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Avatar and Name */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 text-amber-400 font-extrabold text-sm flex items-center justify-center shrink-0">
                      {emp.profile_image ? (
                        <img
                          src={emp.profile_image}
                          alt={emp.full_name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        emp.full_name
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')
                      )}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition-colors leading-tight">
                        {emp.full_name}
                      </h3>
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {emp.employee_code}
                      </span>
                    </div>
                  </div>

                  {!isReadOnly && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditEmployee && onEditEmployee(emp);
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                      title="Edit employee record"
                    >
                      <Edit2 size={14} />
                    </button>
                  )}
                </div>

                {/* Assigned Roles Pillbox */}
                <div className="mb-4">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Assigned Organizational Roles
                  </div>
                  {assignedRoles.length > 0 ? (
                    <div className="space-y-1.5">
                      {assignedRoles.map((r) => {
                        const dept = departments.find((d) => d.id === r.department_id);
                        return (
                          <div
                            key={r.id}
                            className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100 text-xs flex items-center justify-between"
                          >
                            <span className="font-bold text-slate-800 truncate">{r.title}</span>
                            <span className="text-[10px] font-semibold text-slate-500 ml-2 shrink-0">
                              {dept ? dept.name : 'Executive'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400 italic bg-slate-50 px-3 py-1.5 rounded-xl block text-center">
                      Unallocated in talent pool
                    </span>
                  )}
                </div>

                {/* Contact Info */}
                <div className="space-y-1.5 text-xs text-slate-600 mb-3">
                  <div className="flex items-center gap-2">
                    <Mail size={13} className="text-slate-400 shrink-0" />
                    <span className="truncate">{emp.email}</span>
                  </div>
                  {emp.phone && (
                    <div className="flex items-center gap-2">
                      <Phone size={13} className="text-slate-400 shrink-0" />
                      <span>{emp.phone}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Row */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="text-slate-500">{emp.employment_type || 'Full-time'}</span>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-bold ${
                    emp.employment_status === 'Active'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {emp.employment_status || 'Active'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
