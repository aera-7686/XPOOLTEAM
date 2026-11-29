import React from 'react';
import {
  Plus,
  Sparkles,
  Focus,
  RotateCcw,
  RotateCw,
  Save,
  Check,
  Download,
  Database,
  Cloud,
  Share2,
  Lock,
  Unlock,
  Eye,
} from 'lucide-react';

export default function Header({
  onAddRole,
  onAutoLayout,
  onFitScreen,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  hasUnsavedChanges,
  onSaveChanges,
  onOpenExportModal,
  onOpenMigrationModal,
  onOpenShareModal,
  storageMode = 'supabase',
  isSupabaseReady = true,
  isReadOnly = true,
  onUnlock,
  onLock,
  currentUser = { name: 'System Admin', role: 'Super Admin' },
}) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs select-none">
      <div className="px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand & Hierarchy title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-400 p-1 flex items-center justify-center shadow-md shadow-amber-400/20 border border-amber-300 shrink-0">
            <img
              src="/xpoolscreen.png"
              alt="XPOOL"
              className="w-full h-full object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <span style={{ display: 'none' }} className="font-black text-slate-950 text-xs">
              XP
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-slate-950 text-lg tracking-tight leading-none font-heading">
                XPOOL
              </span>
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
                Organization Chart
              </span>
              {isReadOnly && (
                <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                  <Eye size={11} className="text-slate-500" />
                  <span>View Only</span>
                </span>
              )}
            </div>
            <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
              Interactive Organizational Hierarchy & Role Canvas
            </p>
          </div>
        </div>

        {/* Right: Controls & Actions */}
        <div className="flex items-center gap-2 lg:gap-3 flex-wrap justify-end">
          {/* Mode Switch: Unlock to Edit vs Locked State */}
          {isReadOnly ? (
            <button
              onClick={onUnlock}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-amber-400 text-xs font-black shadow-md border border-slate-700 transition-all cursor-pointer"
              title="Click and enter password to unlock editing"
            >
              <Lock size={14} className="text-amber-400" />
              <span>Unlock to Edit</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onAddRole}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-950 text-xs font-black shadow-md shadow-amber-400/20 transition-all cursor-pointer"
                title="Add a new role container to the chart"
              >
                <Plus size={16} strokeWidth={3} />
                <span>Add Role</span>
              </button>

              <button
                onClick={onLock}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold transition-all cursor-pointer"
                title="Lock back into View-Only mode"
              >
                <Unlock size={14} className="text-amber-600" />
                <span className="hidden sm:inline">Lock</span>
              </button>
            </div>
          )}

          {/* Canvas Actions: Auto Layout (only when editing) & Fit Screen */}
          <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200">
            {!isReadOnly && (
              <button
                onClick={onAutoLayout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-950 hover:bg-white transition-all shadow-xs cursor-pointer"
                title="Automatically align all parent and child branches in neat top-down hierarchy"
              >
                <Sparkles size={14} className="text-amber-500" />
                <span className="hidden sm:inline">Auto Layout</span>
              </button>
            )}

            <button
              onClick={onFitScreen}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-950 hover:bg-white transition-all shadow-xs cursor-pointer"
              title="Fit and center all containers in view"
            >
              <Focus size={14} className="text-slate-500" />
              <span className="hidden sm:inline">Fit Screen</span>
            </button>
          </div>

          {/* Undo / Redo */}
          {!isReadOnly && (
            <div className="flex items-center gap-0.5 bg-slate-100/90 p-1 rounded-xl border border-slate-200">
              <button
                onClick={onUndo}
                disabled={!canUndo}
                className={`p-1.5 rounded-lg transition-colors ${
                  canUndo
                    ? 'text-slate-700 hover:text-slate-950 hover:bg-white shadow-xs cursor-pointer'
                    : 'text-slate-300 cursor-not-allowed'
                }`}
                title="Undo (Ctrl+Z)"
              >
                <RotateCcw size={14} />
              </button>
              <button
                onClick={onRedo}
                disabled={!canRedo}
                className={`p-1.5 rounded-lg transition-colors ${
                  canRedo
                    ? 'text-slate-700 hover:text-slate-950 hover:bg-white shadow-xs cursor-pointer'
                    : 'text-slate-300 cursor-not-allowed'
                }`}
                title="Redo (Ctrl+Y)"
              >
                <RotateCw size={14} />
              </button>
            </div>
          )}

          {/* Save Changes button */}
          {!isReadOnly && (
            <button
              onClick={onSaveChanges}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                hasUnsavedChanges
                  ? 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-md shadow-amber-400/30 ring-2 ring-amber-400/50 active:scale-95 animate-pulse'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200'
              }`}
              title={
                hasUnsavedChanges
                  ? 'Click to push all pending updates to Supabase Cloud'
                  : 'All organizational changes are saved in Supabase'
              }
            >
              {hasUnsavedChanges ? (
                <>
                  <Save size={15} />
                  <span>Save to Supabase *</span>
                </>
              ) : (
                <>
                  <Check size={15} className="text-emerald-600" strokeWidth={3} />
                  <span>Saved</span>
                </>
              )}
            </button>
          )}

          {/* Export button */}
          <button
            onClick={onOpenExportModal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
            title="Export chart as PNG, PDF or JSON"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* Supabase Status Pill */}
          <div
            onClick={onOpenMigrationModal}
            className={`hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition-colors ${
              storageMode === 'supabase' && isSupabaseReady
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
            }`}
            title="Supabase Database Connection Status"
          >
            <Cloud size={14} className="text-emerald-600" />
            <span className="text-[11px] font-bold">Supabase: Synced</span>
          </div>

          {/* Admin User Badge */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full bg-slate-950 text-amber-400 font-extrabold text-xs flex items-center justify-center border border-slate-800 shadow-sm">
              XP
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-900 leading-none">
                {currentUser.name}
              </span>
              <span className="text-[10px] font-semibold text-amber-600 leading-tight mt-0.5">
                {isReadOnly ? 'Viewer' : currentUser.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
