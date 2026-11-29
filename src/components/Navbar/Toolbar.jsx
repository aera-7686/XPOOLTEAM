import React from 'react';
import {
  Plus,
  Sparkles,
  RotateCcw,
  RotateCw,
  Save,
  Download,
  Search,
  Filter,
  Building2,
  Briefcase,
  UserPlus,
  X,
  CheckCircle,
} from 'lucide-react';
import { ROLE_CATEGORIES, EMPLOYEE_STATUSES } from '../../config/constants';

export default function Toolbar({
  onAddRole,
  onAddDepartment,
  onAddEmployee,
  onAutoLayout,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  hasUnsavedChanges,
  onSaveChanges,
  onExport,
  searchQuery,
  setSearchQuery,
  filterDepartment,
  setFilterDepartment,
  filterStatus,
  setFilterStatus,
  filterVacantOnly,
  setFilterVacantOnly,
  filterCategory,
  setFilterCategory,
  departments = [],
  isReadOnly = false,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    filterDepartment !== 'ALL' ||
    filterStatus !== 'ALL' ||
    filterCategory !== 'ALL' ||
    filterVacantOnly;

  const resetFilters = () => {
    setSearchQuery('');
    setFilterDepartment('ALL');
    setFilterStatus('ALL');
    setFilterCategory('ALL');
    setFilterVacantOnly(false);
  };

  return (
    <div className="bg-white border-b border-slate-200/80 px-4 lg:px-8 py-3 space-y-3">
      {/* Upper Row: Action Buttons */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        {/* Left Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          {!isReadOnly && (
            <>
              {/* Add Role Button */}
              <button
                onClick={onAddRole}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-500 text-slate-950 transition-all shadow-sm shadow-amber-400/20 active:scale-95"
              >
                <Plus size={15} strokeWidth={2.5} />
                <span>Add Role</span>
              </button>

              {/* Add Department Button */}
              <button
                onClick={onAddDepartment}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-sm active:scale-95"
              >
                <Building2 size={14} />
                <span>Add Department</span>
              </button>

              {/* Register / Assign Employee */}
              <button
                onClick={onAddEmployee}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-slate-300 hover:bg-slate-50 text-slate-800 transition-colors"
              >
                <UserPlus size={14} />
                <span>Assign Employee</span>
              </button>

              <div className="h-5 w-px bg-slate-200 hidden sm:block mx-1" />

              {/* Auto Layout */}
              <button
                onClick={() => onAutoLayout && onAutoLayout('TB')}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                title="Auto-organize hierarchy diagram"
              >
                <Sparkles size={14} className="text-amber-500" />
                <span>Auto Layout</span>
              </button>

              {/* Undo / Redo */}
              <div className="hidden sm:flex items-center gap-1 border border-slate-200 rounded-xl p-0.5">
                <button
                  onClick={onUndo}
                  disabled={!canUndo}
                  className={`p-1.5 rounded-lg transition-colors ${
                    canUndo ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-300 cursor-not-allowed'
                  }`}
                  title="Undo (Ctrl+Z)"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  onClick={onRedo}
                  disabled={!canRedo}
                  className={`p-1.5 rounded-lg transition-colors ${
                    canRedo ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-300 cursor-not-allowed'
                  }`}
                  title="Redo (Ctrl+Y)"
                >
                  <RotateCw size={14} />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Right Action Buttons: Save & Export */}
        <div className="flex items-center gap-2">
          {!isReadOnly && (
            <button
              onClick={onSaveChanges}
              disabled={!hasUnsavedChanges}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
                hasUnsavedChanges
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20 animate-pulse'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
              title="Save all changes to database"
            >
              <Save size={14} />
              <span>{hasUnsavedChanges ? 'Save Changes *' : 'Saved'}</span>
            </button>
          )}

          {/* Export Dropdown / Modal Trigger */}
          <button
            onClick={onExport}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 transition-colors shadow-xs"
          >
            <Download size={14} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Lower Row: Search and Filtering */}
      <div className="flex items-center gap-2 flex-wrap text-xs">
        {/* Search Bar */}
        <div className="relative flex-1 min-w-[220px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search employee, designation, department, ID..."
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 bg-slate-50/50"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Department Filter */}
        <select
          value={filterDepartment}
          onChange={(e) => setFilterDepartment(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-slate-700"
        >
          <option value="ALL">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        {/* Role Category Filter */}
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-slate-700"
        >
          <option value="ALL">All Categories</option>
          {ROLE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-slate-700"
        >
          <option value="ALL">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        {/* Vacant Positions Pill */}
        <label className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white cursor-pointer select-none hover:bg-slate-50 transition-colors">
          <input
            type="checkbox"
            checked={filterVacantOnly}
            onChange={(e) => setFilterVacantOnly(e.target.checked)}
            className="rounded text-amber-500 focus:ring-amber-400"
          />
          <span className="font-semibold text-slate-700">Vacant Only</span>
        </label>

        {/* Reset Filters */}
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="px-2.5 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1"
          >
            <X size={13} />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
