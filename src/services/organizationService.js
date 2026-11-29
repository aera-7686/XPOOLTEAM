import { storageEngine } from './storageEngine.js';

/**
 * Standard RFC-compliant UUID generator compatible with Node and all browsers
 */
export function generateUUID() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Validates whether assigning newParentId to roleId would create a circular hierarchy or self-reference.
 * Returns { valid: boolean, error?: string }
 */
export function validateReportingRelationship(roles, targetId, newParentId) {
  if (!targetId) return { valid: false, error: 'Target role is required.' };
  if (!newParentId) return { valid: true }; // Top-level role is valid
  if (targetId === newParentId) {
    return { valid: false, error: 'A role cannot connect to itself.' };
  }

  // Check if targetId is an ancestor of newParentId (cycle detection in DAG)
  const queue = [newParentId];
  const visited = new Set();
  const maxDepth = 200;
  let count = 0;

  while (queue.length > 0 && count < maxDepth) {
    const currentId = queue.shift();
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    if (currentId === targetId) {
      return {
        valid: false,
        error: 'Invalid connection: This would create a circular loop in the hierarchy.',
      };
    }

    const currentRole = roles.find((r) => r.id === currentId);
    if (currentRole) {
      const parents = Array.isArray(currentRole.parent_role_ids) && currentRole.parent_role_ids.length > 0
        ? currentRole.parent_role_ids
        : (currentRole.parent_role_id ? [currentRole.parent_role_id] : []);

      parents.forEach((p) => {
        if (p && !visited.has(p)) queue.push(p);
      });
    }
    count++;
  }

  return { valid: true };
}

/**
 * Check if a role is protected from deletion (Founder & Board roles)
 */
export function isProtectedRole(role) {
  if (!role) return false;
  const protectedCategories = ['Founder', 'Board'];
  return protectedCategories.includes(role.category) || role.id === 'role-founder';
}

/**
 * Get all descendants (direct and indirect subordinates) of a role
 */
export function getRoleDescendants(roles, roleId) {
  const descendants = [];
  const queue = [roleId];

  while (queue.length > 0) {
    const currentId = queue.shift();
    const children = roles.filter((r) => r.parent_role_id === currentId);
    children.forEach((child) => {
      descendants.push(child);
      queue.push(child.id);
    });
  }

  return descendants;
}

class OrganizationService {
  // ─────────────────────────────────────────────────────────────
  // ROLE ACTIONS
  // ─────────────────────────────────────────────────────────────

  async createRole(roles, newRoleData, actor = 'System Admin') {
    const id = newRoleData.id || generateUUID();
    const parentIds = Array.isArray(newRoleData.parent_role_ids) && newRoleData.parent_role_ids.length > 0
      ? newRoleData.parent_role_ids
      : (newRoleData.parent_role_id ? [newRoleData.parent_role_id] : []);

    const role = {
      ...newRoleData,
      id,
      parent_role_id: parentIds[0] || null,
      parent_role_ids: parentIds,
      metadata: {
        ...(newRoleData.metadata || {}),
        parent_role_ids: parentIds,
      },
      responsibilities: Array.isArray(newRoleData.responsibilities)
        ? newRoleData.responsibilities
        : (newRoleData.responsibilities || '').split('\n').filter(Boolean),
      is_vacant: !newRoleData.employee_id,
      status: newRoleData.status || 'Active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Circular check if parent is specified
    if (role.parent_role_id) {
      const check = validateReportingRelationship(roles, id, role.parent_role_id);
      if (!check.valid) throw new Error(check.error);
    }

    const updatedRoles = [...roles, role];
    await storageEngine.persistRoles(updatedRoles);

    await storageEngine.persistAuditLog({
      id: generateUUID(),
      action: 'CREATE_ROLE',
      entity_type: 'role',
      entity_id: id,
      old_value: null,
      new_value: role,
      performed_by: actor,
      created_at: new Date().toISOString(),
    });

    return { role, roles: updatedRoles };
  }

  async updateRole(roles, roleId, updates, actor = 'System Admin') {
    const existing = roles.find((r) => r.id === roleId);
    if (!existing) throw new Error('Role not found.');

    // Protect Founder / Board category mutation if attempted maliciously
    if (isProtectedRole(existing) && updates.category && updates.category !== existing.category) {
      throw new Error(`The ${existing.category} role category is protected and cannot be changed.`);
    }

    // Validate reporting relationship if parent is changing
    if (updates.parent_role_id !== undefined && updates.parent_role_id !== existing.parent_role_id) {
      const check = validateReportingRelationship(roles, roleId, updates.parent_role_id);
      if (!check.valid) throw new Error(check.error);
    }

    let parentRoleIds = Array.isArray(existing.parent_role_ids) ? [...existing.parent_role_ids] : (existing.parent_role_id ? [existing.parent_role_id] : []);
    if (updates.parent_role_ids !== undefined) {
      parentRoleIds = updates.parent_role_ids;
    } else if (updates.parent_role_id !== undefined) {
      if (updates.parent_role_id) {
        if (!parentRoleIds.includes(updates.parent_role_id)) {
          parentRoleIds = [updates.parent_role_id, ...parentRoleIds];
        }
      } else {
        parentRoleIds = [];
      }
    }

    const updatedRole = {
      ...existing,
      ...updates,
      parent_role_id: parentRoleIds[0] || null,
      parent_role_ids: parentRoleIds,
      metadata: {
        ...(existing.metadata || {}),
        parent_role_ids: parentRoleIds,
      },
      // Automatically update vacancy flag based on employee assignment
      is_vacant: updates.employee_id !== undefined ? !updates.employee_id : existing.is_vacant,
      updated_at: new Date().toISOString(),
    };

    const updatedRoles = roles.map((r) => (r.id === roleId ? updatedRole : r));
    await storageEngine.persistRoles(updatedRoles);

    await storageEngine.persistAuditLog({
      id: generateUUID(),
      action: 'UPDATE_ROLE',
      entity_type: 'role',
      entity_id: roleId,
      old_value: existing,
      new_value: updatedRole,
      performed_by: actor,
      created_at: new Date().toISOString(),
    });

    return { role: updatedRole, roles: updatedRoles };
  }

  async deleteRole(roles, roleId, actor = 'System Admin') {
    const existing = roles.find((r) => r.id === roleId);
    if (!existing) throw new Error('Role not found.');

    if (isProtectedRole(existing)) {
      throw new Error(`The ${existing.title} position (${existing.category}) is protected from deletion by enterprise policy.`);
    }

    // Reparent immediate children to the deleted role's parent to avoid orphan branches
    const newParentId = existing.parent_role_id || null;
    const updatedRoles = roles
      .filter((r) => r.id !== roleId)
      .map((r) => (r.parent_role_id === roleId ? { ...r, parent_role_id: newParentId } : r));

    await storageEngine.persistRoles(updatedRoles, roleId);

    await storageEngine.persistAuditLog({
      id: generateUUID(),
      action: 'DELETE_ROLE',
      entity_type: 'role',
      entity_id: roleId,
      old_value: existing,
      new_value: { message: `Role deleted. Subordinates re-parented to ${newParentId || 'root'}` },
      performed_by: actor,
      created_at: new Date().toISOString(),
    });

    return { roles: updatedRoles };
  }

  async duplicateRole(roles, roleId, actor = 'System Admin') {
    const existing = roles.find((r) => r.id === roleId);
    if (!existing) throw new Error('Role to duplicate was not found.');

    const newId = generateUUID();
    const duplicated = {
      ...existing,
      id: newId,
      title: `${existing.title} (Copy)`,
      employee_id: null, // Duplicated role is initially vacant
      is_vacant: true,
      position_x: (existing.position_x || 0) + 40,
      position_y: (existing.position_y || 0) + 40,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const updatedRoles = [...roles, duplicated];
    await storageEngine.persistRoles(updatedRoles);

    await storageEngine.persistAuditLog({
      id: generateUUID(),
      action: 'DUPLICATE_ROLE',
      entity_type: 'role',
      entity_id: newId,
      old_value: { sourceRoleId: roleId },
      new_value: duplicated,
      performed_by: actor,
      created_at: new Date().toISOString(),
    });

    return { role: duplicated, roles: updatedRoles };
  }

  async addParentConnection(roles, childId, newParentId, actor = 'System Admin') {
    const child = roles.find((r) => r.id === childId);
    if (!child) throw new Error('Role not found.');

    const currentParents = Array.isArray(child.parent_role_ids) && child.parent_role_ids.length > 0
      ? [...child.parent_role_ids]
      : (child.parent_role_id ? [child.parent_role_id] : []);

    if (!currentParents.includes(newParentId)) {
      currentParents.push(newParentId);
    }

    const updatedChild = {
      ...child,
      parent_role_id: currentParents[0],
      parent_role_ids: currentParents,
      metadata: {
        ...(child.metadata || {}),
        parent_role_ids: currentParents,
      },
      updated_at: new Date().toISOString(),
    };

    const updatedRoles = roles.map((r) => (r.id === childId ? updatedChild : r));
    storageEngine.persistRoles(updatedRoles);
    return { role: updatedChild, roles: updatedRoles };
  }

  async removeParentConnection(roles, childId, parentIdToRemove, actor = 'System Admin') {
    const child = roles.find((r) => r.id === childId);
    if (!child) throw new Error('Role not found.');

    const currentParents = Array.isArray(child.parent_role_ids) && child.parent_role_ids.length > 0
      ? child.parent_role_ids.filter((p) => p !== parentIdToRemove)
      : (child.parent_role_id === parentIdToRemove ? [] : (child.parent_role_id ? [child.parent_role_id] : []));

    const updatedChild = {
      ...child,
      parent_role_id: currentParents[0] || null,
      parent_role_ids: currentParents,
      metadata: {
        ...(child.metadata || {}),
        parent_role_ids: currentParents,
      },
      updated_at: new Date().toISOString(),
    };

    const updatedRoles = roles.map((r) => (r.id === childId ? updatedChild : r));
    storageEngine.persistRoles(updatedRoles);
    return { role: updatedChild, roles: updatedRoles };
  }

  async reassignReportingManager(roles, roleId, newParentId, actor = 'System Admin') {
    return this.updateRole(roles, roleId, { parent_role_id: newParentId }, actor);
  }

  async assignEmployee(roles, roleId, employeeId, actor = 'System Admin') {
    return this.updateRole(roles, roleId, { employee_id: employeeId, is_vacant: !employeeId }, actor);
  }

  // ─────────────────────────────────────────────────────────────
  // DEPARTMENT ACTIONS
  // ─────────────────────────────────────────────────────────────

  async createDepartment(departments, newDeptData, actor = 'System Admin') {
    const id = newDeptData.id || generateUUID();
    const dept = {
      ...newDeptData,
      id,
      status: newDeptData.status || 'Active',
      color: newDeptData.color || '#FFC400',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const updatedDepts = [...departments, dept];
    await storageEngine.persistDepartments(updatedDepts);

    await storageEngine.persistAuditLog({
      id: generateUUID(),
      action: 'CREATE_DEPARTMENT',
      entity_type: 'department',
      entity_id: id,
      old_value: null,
      new_value: dept,
      performed_by: actor,
      created_at: new Date().toISOString(),
    });

    return { department: dept, departments: updatedDepts };
  }

  async updateDepartment(departments, deptId, updates, actor = 'System Admin') {
    const existing = departments.find((d) => d.id === deptId);
    if (!existing) throw new Error('Department not found.');

    const updatedDept = {
      ...existing,
      ...updates,
      updated_at: new Date().toISOString(),
    };

    const updatedDepts = departments.map((d) => (d.id === deptId ? updatedDept : d));
    await storageEngine.persistDepartments(updatedDepts);

    await storageEngine.persistAuditLog({
      id: generateUUID(),
      action: 'UPDATE_DEPARTMENT',
      entity_type: 'department',
      entity_id: deptId,
      old_value: existing,
      new_value: updatedDept,
      performed_by: actor,
      created_at: new Date().toISOString(),
    });

    return { department: updatedDept, departments: updatedDepts };
  }

  async deleteDepartment(departments, roles, deptId, actor = 'System Admin') {
    const existing = departments.find((d) => d.id === deptId);
    if (!existing) throw new Error('Department not found.');

    // Unlink department from assigned roles rather than deleting roles
    const updatedRoles = roles.map((r) => (r.department_id === deptId ? { ...r, department_id: null } : r));
    const updatedDepts = departments.filter((d) => d.id !== deptId);

    await storageEngine.persistDepartments(updatedDepts, deptId);
    await storageEngine.persistRoles(updatedRoles);

    await storageEngine.persistAuditLog({
      id: generateUUID(),
      action: 'DELETE_DEPARTMENT',
      entity_type: 'department',
      entity_id: deptId,
      old_value: existing,
      new_value: { message: 'Department removed. Associated roles unlinked.' },
      performed_by: actor,
      created_at: new Date().toISOString(),
    });

    return { departments: updatedDepts, roles: updatedRoles };
  }

  // ─────────────────────────────────────────────────────────────
  // EMPLOYEE ACTIONS
  // ─────────────────────────────────────────────────────────────

  async createEmployee(employees, newEmpData, actor = 'System Admin') {
    const id = newEmpData.id || generateUUID();
    const emp = {
      ...newEmpData,
      id,
      employee_code: newEmpData.employee_code || `XP-${Math.floor(1000 + Math.random() * 9000)}`,
      employment_type: newEmpData.employment_type || 'Full-time',
      employment_status: newEmpData.employment_status || 'Active',
      joined_at: newEmpData.joined_at || new Date().toISOString().split('T')[0],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const updatedEmployees = [...employees, emp];
    await storageEngine.persistEmployees(updatedEmployees);

    await storageEngine.persistAuditLog({
      id: generateUUID(),
      action: 'CREATE_EMPLOYEE',
      entity_type: 'employee',
      entity_id: id,
      old_value: null,
      new_value: emp,
      performed_by: actor,
      created_at: new Date().toISOString(),
    });

    return { employee: emp, employees: updatedEmployees };
  }

  async updateEmployee(employees, empId, updates, actor = 'System Admin') {
    const existing = employees.find((e) => e.id === empId);
    if (!existing) throw new Error('Employee not found.');

    const updatedEmp = {
      ...existing,
      ...updates,
      updated_at: new Date().toISOString(),
    };

    const updatedEmployees = employees.map((e) => (e.id === empId ? updatedEmp : e));
    await storageEngine.persistEmployees(updatedEmployees);

    await storageEngine.persistAuditLog({
      id: generateUUID(),
      action: 'UPDATE_EMPLOYEE',
      entity_type: 'employee',
      entity_id: empId,
      old_value: existing,
      new_value: updatedEmp,
      performed_by: actor,
      created_at: new Date().toISOString(),
    });

    return { employee: updatedEmp, employees: updatedEmployees };
  }
}

export const organizationService = new OrganizationService();
