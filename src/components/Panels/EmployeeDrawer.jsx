import React from 'react';
import {
  X,
  Mail,
  Phone,
  Calendar,
  Briefcase,
  Building2,
  Users,
  Shield,
  Crown,
  ChevronRight,
  UserCheck,
  UserX,
  Edit2,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  History,
} from 'lucide-react';
import { CATEGORY_COLORS } from '../../config/constants';

export default function EmployeeDrawer({
  isOpen,
  onClose,
  role,
  employee,
  department,
  parentRole,
  parentEmployee,
  subordinates = [],
  auditLogs = [],
  onSelectRole,
  onEditRole,
  onAssignEmployee,
  onVacateRole,
  isReadOnly = false,
}) {
  if (!isOpen || !role) return null;

  const isFounder = role.category === 'Founder';
  const isBoard = role.category === 'Board';
  const isVacant = role.is_vacant || !employee;
  const categoryStyle = CATEGORY_COLORS[role.category] || CATEGORY_COLORS['Junior Executive'];

  // Initials
  const getInitials = (name) => {
    if (!name) return 'XP';
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  // Filter audit logs for this role
  const roleHistory = auditLogs.filter(
    (log) => log.entity_id === role.id || log.new_value?.id === role.id
  );

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[440px] bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <h3 className="font-extrabold text-slate-900 text-sm tracking-tight uppercase">
            Position & Profile Inspector
          </h3>
        </div>
        <div className="flex items-center gap-1">
          {!isReadOnly && (
            <button
              onClick={() => onEditRole && onEditRole(role)}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 rounded-xl transition-colors text-xs font-semibold flex items-center gap-1"
              title="Edit Position Details"
            >
              <Edit2 size={14} />
              <span>Edit</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Drawer Body */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Profile Card Summary */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 text-center relative overflow-hidden">
          {/* Top banner accent */}
          <div
            className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600"
            style={department?.color ? { backgroundColor: department.color } : {}}
          />

          <div className="mx-auto w-20 h-20 rounded-2xl overflow-hidden border-2 border-white shadow-md mb-3 flex items-center justify-center bg-slate-900 text-amber-400 font-extrabold text-xl">
            {isVacant ? (
              <span className="text-sm font-bold text-amber-300">VACANT</span>
            ) : employee?.profile_image ? (
              <img
                src={employee.profile_image}
                alt={employee.full_name}
                className="w-full h-full object-cover"
              />
            ) : (
              getInitials(employee?.full_name)
            )}
          </div>

          <h2 className="text-lg font-black text-slate-900 leading-tight">
            {isVacant ? 'Unassigned Position' : employee?.full_name}
          </h2>
          <p className="text-xs font-bold text-amber-600 mt-0.5">{role.title}</p>

          <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${categoryStyle.badge}`}>
              {role.category}
            </span>
            {department && (
              <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-800">
                {department.name}
              </span>
            )}
            <span
              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                isVacant
                  ? 'bg-amber-100 text-amber-800 border border-amber-300'
                  : employee?.employment_status === 'Active'
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {isVacant ? 'Position Vacant' : employee?.employment_status || 'Active'}
            </span>
          </div>

          {!isReadOnly && (
            <div className="mt-4 pt-4 border-t border-slate-200/60 flex items-center justify-center gap-2">
              <button
                onClick={() => onAssignEmployee && onAssignEmployee(role)}
                className="px-3.5 py-1.5 text-xs font-bold bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
              >
                <UserCheck size={14} className="text-emerald-600" />
                <span>{isVacant ? 'Assign Employee' : 'Reassign Person'}</span>
              </button>

              {!isVacant && onVacateRole && (
                <button
                  onClick={() => onVacateRole(role.id)}
                  className="px-3 py-1.5 text-xs font-bold text-amber-700 hover:bg-amber-50 rounded-xl transition-colors flex items-center gap-1"
                  title="Make position vacant without deleting employee record"
                >
                  <UserX size={14} />
                  <span>Vacate Role</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Employee Contact & Identification Details */}
        {!isVacant && employee && (
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-slate-900 tracking-wider uppercase">
              Employee Information
            </h4>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Employee ID:</span>
                <span className="font-mono font-bold text-slate-900">
                  {employee.employee_code || 'XP-PENDING'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Mail size={13} className="text-slate-400" /> Email:
                </span>
                <a
                  href={`mailto:${employee.email}`}
                  className="font-medium text-amber-600 hover:underline truncate max-w-[200px]"
                >
                  {employee.email}
                </a>
              </div>
              {employee.phone && (
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Phone size={13} className="text-slate-400" /> Phone:
                  </span>
                  <span className="font-medium text-slate-800">{employee.phone}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Calendar size={13} className="text-slate-400" /> Joined At:
                </span>
                <span className="font-medium text-slate-800">
                  {employee.joined_at || 'Jan 2023'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Reporting Manager */}
        <div className="space-y-2">
          <h4 className="text-xs font-extrabold text-slate-900 tracking-wider uppercase">
            Reports To (Manager)
          </h4>
          {parentRole ? (
            <div
              onClick={() => onSelectRole && onSelectRole(parentRole)}
              className="bg-white rounded-2xl border border-slate-200 p-3.5 hover:border-amber-400 hover:shadow-md transition-all cursor-pointer flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
                  {getInitials(parentEmployee?.full_name)}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {parentRole.title}
                  </h5>
                  <p className="text-[11px] text-slate-500">
                    {parentEmployee ? parentEmployee.full_name : 'Vacant Manager Position'}
                  </p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-400 group-hover:text-amber-500" />
            </div>
          ) : (
            <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-3.5 text-center text-xs text-slate-500 italic">
              {isFounder ? 'Top of Organizational Hierarchy (Founder)' : 'Independent Role / Direct to Board'}
            </div>
          )}
        </div>

        {/* Direct Subordinates / Team Members */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold text-slate-900 tracking-wider uppercase">
              Direct Team Members ({subordinates.length})
            </h4>
          </div>
          {subordinates.length > 0 ? (
            <div className="space-y-2">
              {subordinates.map(({ role: subRole, employee: subEmp }) => (
                <div
                  key={subRole.id}
                  onClick={() => onSelectRole && onSelectRole(subRole)}
                  className="bg-white rounded-xl border border-slate-200 p-3 hover:border-amber-400 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-slate-100 font-bold text-[10px] flex items-center justify-center text-slate-700">
                      {subRole.is_vacant ? '?' : getInitials(subEmp?.full_name)}
                    </div>
                    <div>
                      <h6 className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                        {subRole.title}
                      </h6>
                      <span className="text-[10px] text-slate-500">
                        {subRole.is_vacant ? 'Vacant' : subEmp?.full_name}
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-amber-500" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
              No direct reports under this position currently.
            </p>
          )}
        </div>

        {/* Job Responsibilities */}
        {role.responsibilities && role.responsibilities.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-extrabold text-slate-900 tracking-wider uppercase">
              Core Responsibilities
            </h4>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2 text-xs">
              {role.responsibilities.map((resp, i) => (
                <div key={i} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 size={14} className="text-amber-500 shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Audit / Position History */}
        <div className="space-y-2 pb-6">
          <h4 className="text-xs font-extrabold text-slate-900 tracking-wider uppercase flex items-center gap-1.5">
            <History size={13} className="text-slate-500" />
            <span>Position Activity History</span>
          </h4>
          {roleHistory.length > 0 ? (
            <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-3 space-y-2.5 text-xs">
              {roleHistory.slice(0, 5).map((log, i) => (
                <div key={i} className="border-b border-slate-200/60 pb-2 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-800">
                    <span>{log.action}</span>
                    <span className="text-slate-400 font-normal">
                      {new Date(log.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    By {log.performed_by || 'System Admin'}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
              No change history recorded yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
