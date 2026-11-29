import React, { useState, useEffect } from 'react';
import { X, Building2, AlertCircle } from 'lucide-react';

const PRESET_COLORS = [
  '#3B82F6', // Blue
  '#EC4899', // Pink
  '#10B981', // Emerald
  '#8B5CF6', // Purple
  '#F59E0B', // Amber
  '#06B6D4', // Cyan
  '#64748B', // Slate
  '#F97316', // Orange
  '#EF4444', // Red
  '#14B8A6', // Teal
];

export default function DepartmentModal({
  isOpen,
  onClose,
  onSubmit,
  onDelete,
  initialDepartment = null,
  roles = [],
}) {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    color: '#3B82F6',
    department_head_id: '',
    status: 'Active',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialDepartment) {
      setFormData({
        name: initialDepartment.name || '',
        code: initialDepartment.code || '',
        description: initialDepartment.description || '',
        color: initialDepartment.color || '#3B82F6',
        department_head_id: initialDepartment.department_head_id || '',
        status: initialDepartment.status || 'Active',
      });
    } else {
      setFormData({
        name: '',
        code: '',
        description: '',
        color: '#3B82F6',
        department_head_id: '',
        status: 'Active',
      });
    }
    setError('');
  }, [initialDepartment, isOpen]);

  if (!isOpen) return null;

  const isEdit = Boolean(initialDepartment);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Please provide a department name.');
      return;
    }

    const payload = {
      ...formData,
      code: formData.code.toUpperCase().trim() || formData.name.substring(0, 4).toUpperCase(),
      department_head_id: formData.department_head_id || null,
    };

    onSubmit(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full flex flex-col overflow-hidden border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold shadow-sm"
              style={{ backgroundColor: formData.color }}
            >
              <Building2 size={18} />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                {isEdit ? 'Edit Department' : 'Create Department'}
              </h3>
              <p className="text-xs text-slate-500">
                {isEdit ? 'Update department metadata and leadership' : 'Register a new functional division in XPOOL'}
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

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700 text-xs">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Department Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Electric Vehicle Operations"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Department Code
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                placeholder="e.g. EVO"
                maxLength={8}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 uppercase font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 bg-white"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Department Head Assignment */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Department Head (Optional)
            </label>
            <select
              value={formData.department_head_id}
              onChange={(e) => setFormData({ ...formData, department_head_id: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 bg-white"
            >
              <option value="">-- No designated head assigned --</option>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} ({r.category})
                </option>
              ))}
            </select>
          </div>

          {/* Department Badge Color */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Theme / Brand Color
            </label>
            <div className="flex items-center gap-2 flex-wrap">
              {PRESET_COLORS.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => setFormData({ ...formData, color: c })}
                  className={`w-7 h-7 rounded-xl transition-transform ${
                    formData.color === c ? 'scale-125 ring-2 ring-slate-900 ring-offset-2' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
              <input
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-7 h-7 p-0 border-0 rounded-xl cursor-pointer"
                title="Custom color"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Scope of responsibilities and mission of this department..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            {isEdit && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`Delete department "${initialDepartment.name}"? Roles will remain intact but unlinked.`)) {
                    onDelete(initialDepartment.id);
                    onClose();
                  }
                }}
                className="px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
              >
                Delete
              </button>
            ) : <div />}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-xl transition-all shadow-md shadow-amber-400/20 active:scale-95"
              >
                {isEdit ? 'Save Changes' : 'Create Department'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
