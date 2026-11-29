import { supabase, checkSupabaseTables } from '../config/supabaseClient.js';
import {
  DEFAULT_DEPARTMENTS,
  DEFAULT_EMPLOYEES,
  DEFAULT_ROLES,
} from '../config/constants.js';

const LOCAL_STORAGE_KEYS = {
  ROLES: 'xpool_org_roles_v1',
  DEPARTMENTS: 'xpool_org_departments_v1',
  EMPLOYEES: 'xpool_org_employees_v1',
  AUDIT_LOGS: 'xpool_org_audit_logs_v1',
  STORAGE_MODE: 'xpool_org_storage_mode',
};

class StorageEngine {
  constructor() {
    this.mode = 'supabase'; // 'supabase' | 'local'
    this.isTablesReady = false;
    this.listeners = new Set();
    this.pendingDeletedRoleIds = new Set();
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify(event, data) {
    this.listeners.forEach((cb) => cb(event, data));
  }

  async initialize() {
    const status = await checkSupabaseTables();
    this.isTablesReady = status.tablesExist;

    if (this.isTablesReady && supabase) {
      this.mode = 'supabase';
      try {
        const remoteData = await this.fetchFromSupabase();
        this.saveToLocalStorage(remoteData);
        return remoteData;
      } catch (err) {
        console.warn('[StorageEngine] Supabase fetch failed, falling back to LocalStorage:', err);
        this.mode = 'local';
      }
    } else {
      this.mode = 'local';
    }

    return this.fetchFromLocalStorage();
  }

  // ─────────────────────────────────────────────────────────────
  // SUPABASE OPERATIONS
  // ─────────────────────────────────────────────────────────────
  async fetchFromSupabase() {
    const [deptRes, rolesRes, empRes, logsRes] = await Promise.all([
      supabase.from('departments').select('*').order('created_at', { ascending: true }),
      supabase.from('roles').select('*').order('display_order', { ascending: true }),
      supabase.from('employees').select('*').order('created_at', { ascending: true }),
      supabase.from('organization_audit_logs').select('*').order('created_at', { ascending: false }).limit(200),
    ]);

    if (deptRes.error) throw deptRes.error;
    if (rolesRes.error) throw rolesRes.error;
    if (empRes.error) throw empRes.error;

    return {
      departments: deptRes.data || [],
      roles: rolesRes.data || [],
      employees: empRes.data || [],
      auditLogs: logsRes.data || [],
      source: 'supabase',
    };
  }

  // ─────────────────────────────────────────────────────────────
  // LOCAL STORAGE OPERATIONS
  // ─────────────────────────────────────────────────────────────
  fetchFromLocalStorage() {
    try {
      const storedRoles = localStorage.getItem(LOCAL_STORAGE_KEYS.ROLES);
      const storedDepts = localStorage.getItem(LOCAL_STORAGE_KEYS.DEPARTMENTS);
      const storedEmps = localStorage.getItem(LOCAL_STORAGE_KEYS.EMPLOYEES);
      const storedLogs = localStorage.getItem(LOCAL_STORAGE_KEYS.AUDIT_LOGS);

      const roles = storedRoles ? JSON.parse(storedRoles) : DEFAULT_ROLES;
      const departments = storedDepts ? JSON.parse(storedDepts) : DEFAULT_DEPARTMENTS;
      const employees = storedEmps ? JSON.parse(storedEmps) : DEFAULT_EMPLOYEES;
      const auditLogs = storedLogs ? JSON.parse(storedLogs) : [];

      if (!storedRoles) localStorage.setItem(LOCAL_STORAGE_KEYS.ROLES, JSON.stringify(roles));
      if (!storedDepts) localStorage.setItem(LOCAL_STORAGE_KEYS.DEPARTMENTS, JSON.stringify(departments));
      if (!storedEmps) localStorage.setItem(LOCAL_STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
      if (!storedLogs) localStorage.setItem(LOCAL_STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));

      return {
        departments,
        roles,
        employees,
        auditLogs,
        source: 'local',
      };
    } catch (err) {
      console.error('[StorageEngine] Error reading LocalStorage:', err);
      return {
        departments: DEFAULT_DEPARTMENTS,
        roles: DEFAULT_ROLES,
        employees: DEFAULT_EMPLOYEES,
        auditLogs: [],
        source: 'memory',
      };
    }
  }

  saveToLocalStorage(data) {
    try {
      if (data.roles) localStorage.setItem(LOCAL_STORAGE_KEYS.ROLES, JSON.stringify(data.roles));
      if (data.departments) localStorage.setItem(LOCAL_STORAGE_KEYS.DEPARTMENTS, JSON.stringify(data.departments));
      if (data.employees) localStorage.setItem(LOCAL_STORAGE_KEYS.EMPLOYEES, JSON.stringify(data.employees));
      if (data.auditLogs) localStorage.setItem(LOCAL_STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(data.auditLogs));
    } catch (err) {
      console.error('[StorageEngine] Error saving to LocalStorage:', err);
    }
  }

  // ─────────────────────────────────────────────────────────────
  // LOCAL IN-MEMORY/CACHE PERSISTENCE (NO AUTO-PUSH TO SUPABASE)
  // ─────────────────────────────────────────────────────────────
  persistRoles(roles, deletedId = null) {
    this.saveToLocalStorage({ roles });
    if (deletedId) {
      this.pendingDeletedRoleIds.add(deletedId);
    }
    // IMPORTANT: Changes stay local and in-memory.
    // They are ONLY pushed to Supabase when the user clicks the "Save" button!
  }

  persistDepartments(departments, deletedId = null) {
    this.saveToLocalStorage({ departments });
  }

  persistEmployees(employees, deletedId = null) {
    this.saveToLocalStorage({ employees });
  }

  persistAuditLog(logEntry) {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.AUDIT_LOGS);
      const logs = stored ? JSON.parse(stored) : [];
      const updated = [logEntry, ...logs].slice(0, 500);
      localStorage.setItem(LOCAL_STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(updated));
    } catch (err) {
      console.error('[StorageEngine] Error recording audit log:', err);
    }
  }

  // ─────────────────────────────────────────────────────────────
  // SUPABASE PUSH: ONLY TRIGGERED WHEN USER CLICKS SAVE BUTTON
  // ─────────────────────────────────────────────────────────────
  async saveToSupabase({ roles = [] }) {
    // 1. ALWAYS persist to LocalStorage immediately so user work is NEVER lost
    this.saveToLocalStorage({ roles });

    if (!supabase) return { success: false, error: 'Supabase client not initialized' };
    try {
      // 2. Upsert current roles into Supabase (only exact valid DB columns)
      // This ensures all foreign key references from children are updated/unlinked before deletions
      if (roles.length > 0) {
        const payload = roles.map((r) => {
          const parents = Array.isArray(r.parent_role_ids) && r.parent_role_ids.length > 0
            ? r.parent_role_ids
            : (r.parent_role_id ? [r.parent_role_id] : []);

          return {
            id: r.id,
            title: r.title,
            department_id: r.department_id || null,
            category: r.category || 'Executive Leadership',
            parent_role_id: parents[0] || null,
            employee_id: r.employee_id || null,
            description: r.description || '',
            responsibilities: Array.isArray(r.responsibilities) ? r.responsibilities : [],
            employment_type: r.employment_type || 'Full-time',
            is_vacant: r.is_vacant ?? true,
            status: r.status || 'Active',
            display_order: r.display_order ?? 10,
            position_x: Math.round(r.position_x || 0),
            position_y: Math.round(r.position_y || 0),
            metadata: {
              ...(r.metadata || {}),
              parent_role_ids: parents,
            },
            created_at: r.created_at || new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
        });

        const { error: rolesErr } = await supabase.from('roles').upsert(payload);
        if (rolesErr) throw rolesErr;
      }

      // 3. Delete any roles that were removed before clicking Save (batch delete)
      if (this.pendingDeletedRoleIds.size > 0) {
        const idsToDelete = Array.from(this.pendingDeletedRoleIds);
        const { error: delErr } = await supabase.from('roles').delete().in('id', idsToDelete);
        if (delErr) {
          console.error('[StorageEngine] Error deleting roles from Supabase:', delErr);
        } else {
          this.pendingDeletedRoleIds.clear();
        }
      }

      this.mode = 'supabase';
      this.isTablesReady = true;

      return { success: true, count: roles.length };
    } catch (err) {
      console.error('[StorageEngine] Error saving to Supabase:', err);
      return { success: false, error: err.message, localSaved: true };
    }
  }

  async syncToSupabase(allData) {
    return this.saveToSupabase({ roles: allData.roles || [] });
  }
}

export const storageEngine = new StorageEngine();
