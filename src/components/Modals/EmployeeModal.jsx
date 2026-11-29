import React, { useState, useEffect } from 'react';
import { X, UserCheck, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { EMPLOYMENT_TYPES, EMPLOYEE_STATUSES } from '../../config/constants';

const SAMPLE_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
];

export default function EmployeeModal({
  isOpen,
  onClose,
  onSubmit,
  initialEmployee = null,
  roles = [],
  onAssignToRole,
}) {
  const [formData, setFormData] = useState({
    full_name: '',
    employee_code: '',
    email: '',
    phone: '',
    profile_image: '',
    employment_type: 'Full-time',
    employment_status: 'Active',
    assigned_role_id: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialEmployee) {
      const assignedRole = roles.find((r) => r.employee_id === initialEmployee.id);
      setFormData({
        full_name: initialEmployee.full_name || '',
        employee_code: initialEmployee.employee_code || '',
        email: initialEmployee.email || '',
        phone: initialEmployee.phone || '',
        profile_image: initialEmployee.profile_image || '',
        employment_type: initialEmployee.employment_type || 'Full-time',
        employment_status: initialEmployee.employment_status || 'Active',
        assigned_role_id: assignedRole?.id || '',
      });
    } else {
      setFormData({
        full_name: '',
        employee_code: `XP-${Math.floor(1000 + Math.random() * 9000)}`,
        email: '',
        phone: '',
        profile_image: SAMPLE_AVATARS[0],
        employment_type: 'Full-time',
        employment_status: 'Active',
        assigned_role_id: '',
      });
    }
    setError('');
  }, [initialEmployee, roles, isOpen]);

  if (!isOpen) return null;

  const isEdit = Boolean(initialEmployee);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.full_name.trim()) {
      setError('Employee name is required.');
      return;
    }
    if (!formData.email.trim()) {
      setError('Employee email is required.');
      return;
    }

    const payload = {
      full_name: formData.full_name.trim(),
      employee_code: formData.employee_code.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      profile_image: formData.profile_image.trim(),
      employment_type: formData.employment_type,
      employment_status: formData.employment_status,
    };

    onSubmit(payload, formData.assigned_role_id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full flex flex-col overflow-hidden border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-sm">
              <UserCheck size={18} />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                {isEdit ? 'Edit Employee Details' : 'Register New Employee'}
              </h3>
              <p className="text-xs text-slate-500">
                {isEdit ? 'Update employee record and position assignment' : 'Add team member to XPOOL talent directory'}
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

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700 text-xs">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                placeholder="e.g. Vikramaditya Rao"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Employee Code / ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.employee_code}
                onChange={(e) => setFormData({ ...formData, employee_code: e.target.value.toUpperCase() })}
                placeholder="e.g. XP-1004"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 font-mono uppercase"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@xpool.in"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
              />
            </div>
          </div>

          {/* Quick Avatar selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Profile Photo URL
            </label>
            <input
              type="url"
              value={formData.profile_image}
              onChange={(e) => setFormData({ ...formData, profile_image: e.target.value })}
              placeholder="https://..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 mb-2"
            />
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500">Quick presets:</span>
              {SAMPLE_AVATARS.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt={`Preset ${i}`}
                  onClick={() => setFormData({ ...formData, profile_image: url })}
                  className={`w-7 h-7 rounded-lg object-cover cursor-pointer border ${
                    formData.profile_image === url ? 'ring-2 ring-amber-400 border-amber-400' : 'opacity-70 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Employment Type
              </label>
              <select
                value={formData.employment_type}
                onChange={(e) => setFormData({ ...formData, employment_type: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 bg-white"
              >
                {EMPLOYMENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Employment Status
              </label>
              <select
                value={formData.employment_status}
                onChange={(e) => setFormData({ ...formData, employment_status: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 bg-white"
              >
                {EMPLOYEE_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Assigned Position Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Assigned Organizational Position (Role)
            </label>
            <select
              value={formData.assigned_role_id}
              onChange={(e) => setFormData({ ...formData, assigned_role_id: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 bg-white"
            >
              <option value="">-- No Position Assigned (Talent Pool / Unallocated) --</option>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} ({r.category}) {r.is_vacant ? '[Currently Vacant]' : ''}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500 mt-1">
              One employee can occupy authorized roles without modifying existing HR records.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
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
              {isEdit ? 'Save Employee' : 'Register Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
