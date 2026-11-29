import React, { useState } from 'react';
import {
  X,
  Database,
  Copy,
  Check,
  Cloud,
  ExternalLink,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import toast from 'react-hot-toast';

const SCHEMA_SQL = `-- XPOOL Technology Pvt. Ltd. - Organizational Hierarchy & Role Management Schema
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_code VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    profile_image TEXT,
    employment_type VARCHAR(50) DEFAULT 'Full-time',
    employment_status VARCHAR(50) DEFAULT 'Active',
    joined_at DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    code VARCHAR(50),
    description TEXT,
    department_head_id UUID,
    color VARCHAR(30) DEFAULT '#FFC400',
    status VARCHAR(50) DEFAULT 'Active',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
    category VARCHAR(100) NOT NULL,
    parent_role_id UUID REFERENCES public.roles(id) ON DELETE SET NULL,
    employee_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
    description TEXT,
    responsibilities TEXT[] DEFAULT ARRAY[]::TEXT[],
    employment_type VARCHAR(50) DEFAULT 'Full-time',
    is_vacant BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'Active',
    display_order INT DEFAULT 0,
    position_x FLOAT DEFAULT 0,
    position_y FLOAT DEFAULT 0,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.organization_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id UUID,
    old_value JSONB,
    new_value JSONB,
    performed_by VARCHAR(255) DEFAULT 'System Admin',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS & Realtime
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read departments" ON public.departments FOR SELECT USING (true);
CREATE POLICY "Public read roles" ON public.roles FOR SELECT USING (true);
CREATE POLICY "Public read employees" ON public.employees FOR SELECT USING (true);
CREATE POLICY "Public read audit logs" ON public.organization_audit_logs FOR SELECT USING (true);

CREATE POLICY "Admin write departments" ON public.departments FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Admin write roles" ON public.roles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Admin write employees" ON public.employees FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Admin write audit logs" ON public.organization_audit_logs FOR ALL USING (true) WITH CHECK (true);`;

export default function MigrationModal({
  isOpen,
  onClose,
  storageMode,
  isSupabaseReady,
  onSyncToSupabase,
  onTriggerCloudSync,
}) {
  const [copied, setCopied] = useState(false);
  const [syncing, setSyncing] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(SCHEMA_SQL);
    setCopied(true);
    toast.success('SQL Migration copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSync = async () => {
    const syncFn = onSyncToSupabase || onTriggerCloudSync;
    if (typeof syncFn === 'function') {
      setSyncing(true);
      try {
        await syncFn();
      } finally {
        setSyncing(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-100">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-sm">
              <Database size={18} />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                Supabase PostgreSQL Setup & Sync
              </h3>
              <p className="text-xs text-slate-500">
                Project URL: <span className="font-mono text-slate-700">https://tnhwrgrmfkdulbkzvhdn.supabase.co</span>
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

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs">
          {/* Status Box */}
          <div
            className={`p-4 rounded-2xl border flex items-center justify-between ${
              storageMode === 'supabase' && isSupabaseReady
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <div className="flex items-center gap-3">
              {storageMode === 'supabase' && isSupabaseReady ? (
                <CheckCircle2 size={24} className="text-emerald-600 shrink-0" />
              ) : (
                <AlertTriangle size={24} className="text-amber-600 shrink-0" />
              )}
              <div>
                <div className="font-extrabold text-sm">
                  {storageMode === 'supabase' && isSupabaseReady
                    ? 'Connected to Supabase PostgreSQL Tables'
                    : 'Local Offline Engine Active (Tables Not Yet Initialized)'}
                </div>
                <p className="text-[11px] opacity-90 mt-0.5">
                  {storageMode === 'supabase' && isSupabaseReady
                    ? 'All changes and reporting hierarchies are actively synchronizing to Supabase in real-time.'
                    : 'The app is currently storing all 33 default XPOOL roles in LocalStorage. Run the SQL schema once in your Supabase SQL Editor to activate PostgreSQL persistence!'}
                </p>
              </div>
            </div>

            <button
              onClick={handleSync}
              disabled={syncing}
              className="px-3.5 py-2 bg-white text-slate-900 hover:bg-slate-50 font-bold rounded-xl border border-slate-300 shadow-sm shrink-0 flex items-center gap-1.5 transition-all active:scale-95"
            >
              <RefreshCw size={14} className={syncing ? 'animate-spin' : ''} />
              <span>{syncing ? 'Syncing...' : 'Sync Now'}</span>
            </button>
          </div>

          {/* Setup Steps */}
          <div>
            <h4 className="font-bold text-slate-900 mb-2">Instructions to apply migration:</h4>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-600 pl-1">
              <li>
                Open the{' '}
                <a
                  href="https://supabase.com/dashboard/project/zuppuxrammhisswduryw/sql"
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-600 font-bold hover:underline inline-flex items-center gap-1"
                >
                  Supabase Project SQL Editor <ExternalLink size={12} />
                </a>
              </li>
              <li>Click <strong>New Query</strong> and paste the SQL script below.</li>
              <li>Click <strong>Run</strong> to execute the DDL definitions and security policies.</li>
              <li>Click <strong>Sync Now</strong> above to populate the tables with all default roles!</li>
            </ol>
          </div>

          {/* SQL Block with Copy */}
          <div className="relative">
            <div className="flex items-center justify-between bg-slate-900 text-slate-300 px-4 py-2 rounded-t-xl text-[11px] font-mono">
              <span>supabase/schema.sql</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-bold transition-colors"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? 'Copied!' : 'Copy SQL'}</span>
              </button>
            </div>
            <pre className="bg-slate-950 text-slate-300 p-4 rounded-b-xl overflow-x-auto max-h-48 text-[11px] font-mono border border-slate-900">
              {SCHEMA_SQL}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-end bg-slate-50/70">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
