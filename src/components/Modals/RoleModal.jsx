import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Briefcase,
  User,
  Users,
  Plus,
  Trash2,
  Check,
  AlertCircle,
  FolderTree,
} from 'lucide-react';
import { validateReportingRelationship, isProtectedRole } from '../../services/organizationService';

export default function RoleModal({
  isOpen,
  onClose,
  onSubmit,
  onDelete,
  initialRole = null,
  roles = [],
  employees = [],
  defaultParentId = null,
}) {
  const [title, setTitle] = useState('');
  const [parentRoleId, setParentRoleId] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [validationError, setValidationError] = useState('');
  const titleInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      if (initialRole) {
        setTitle(initialRole.title || '');
        setParentRoleId(initialRole.parent_role_id || '');
        setEmployeeId(initialRole.employee_id || '');
      } else {
        setTitle('');
        setParentRoleId(defaultParentId || '');
        setEmployeeId('');
      }
      setValidationError('');
      setTimeout(() => {
        titleInputRef.current?.focus();
      }, 100);
    }
  }, [initialRole, defaultParentId, isOpen]);

  if (!isOpen) return null;

  const isEdit = Boolean(initialRole);
  const isProtected = isEdit && isProtectedRole(initialRole);

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setValidationError('Please enter a Role Title for the container.');
      titleInputRef.current?.focus();
      return;
    }

    // Validate circular relationship if parent changed
    if (parentRoleId) {
      const check = validateReportingRelationship(
        roles,
        initialRole?.id || 'temp-new-id',
        parentRoleId
      );
      if (!check.valid) {
        setValidationError(check.error);
        return;
      }
    }

    const payload = {
      title: cleanTitle,
      parent_role_id: parentRoleId || null,
      employee_id: employeeId || null,
      category: cleanTitle.toUpperCase().includes('FOUNDER')
        ? 'Founder'
        : cleanTitle.toUpperCase().includes('CHIEF') || cleanTitle.toUpperCase().includes('HEAD')
        ? 'Executive Leadership'
        : 'Team Lead',
      status: 'Active',
    };

    onSubmit(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shadow-sm">
              <Briefcase size={20} />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                {isEdit ? 'Edit Role Container' : 'Add Role Container'}
              </h3>
              <p className="text-xs text-slate-500">
                {isEdit
                  ? 'Update container title, reporting parent or assignee'
                  : 'Specify the designation title to add a new container to the chart'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
          {validationError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-2.5 text-red-800 text-xs font-semibold">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-red-600" />
              <span>{validationError}</span>
            </div>
          )}

          {/* 1. ROLE TITLE (Primary Input) */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold text-slate-900 uppercase tracking-wide flex items-center justify-between">
              <span>Role Designation / Title *</span>
              <span className="text-[11px] font-normal text-amber-600">e.g. CEO, CTO, Developer</span>
            </label>
            <input
              ref={titleInputRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter Role Title (e.g. Chief Operating Officer)"
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-amber-400 focus:ring-4 focus:ring-amber-400/20 text-slate-900 font-bold text-base outline-none transition-all placeholder:font-normal placeholder:text-slate-400"
              required
            />
          </div>

          {/* 2. PARENT CONTAINER (Reports to) */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
              <FolderTree size={14} className="text-slate-500" />
              <span>Connect Under Parent Container (Reports To)</span>
            </label>
            <select
              value={parentRoleId}
              onChange={(e) => setParentRoleId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 text-slate-800 font-semibold text-sm outline-none transition-all bg-white"
            >
              <option value="">None (Top-Level Container)</option>
              {roles
                .filter((r) => !initialRole || r.id !== initialRole.id)
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    Under: {r.title}
                  </option>
                ))}
            </select>
            <p className="text-[11px] text-slate-500">
              One container can connect to many subordinate containers.
            </p>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            {isEdit && !isProtected ? (
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Are you sure you want to delete container "${initialRole.title}"?`)) {
                    onDelete && onDelete(initialRole.id);
                    onClose();
                  }
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-red-600 hover:text-red-700 hover:bg-red-50 text-xs font-bold transition-colors"
              >
                <Trash2 size={15} />
                <span>Delete</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-950 text-xs font-black shadow-md shadow-amber-400/20 transition-all"
              >
                <Check size={16} strokeWidth={3} />
                <span>{isEdit ? 'Save Changes' : 'Create Container'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
