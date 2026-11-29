import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  MarkerType,
} from '@xyflow/react';
import toast from 'react-hot-toast';
import { storageEngine } from '../services/storageEngine';
import {
  organizationService,
  validateReportingRelationship,
  getRoleDescendants,
  isProtectedRole,
} from '../services/organizationService';
import { getAutoLayoutedElements } from '../services/layoutEngine';

export function useOrgChart(initialActor = 'System Admin') {
  const [loading, setLoading] = useState(true);
  const [storageMode, setStorageMode] = useState('local'); // 'supabase' | 'local'
  const [isSupabaseReady, setIsSupabaseReady] = useState(false);

  // Core Data
  const [roles, setRoles] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  // Selected entities for drawers & modals
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Canvas visual state
  const [collapsedNodes, setCollapsedNodes] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterVacantOnly, setFilterVacantOnly] = useState(false);
  const [filterCategory, setFilterCategory] = useState('ALL');

  // Undo / Redo history
  const undoStackRef = useRef([]);
  const redoStackRef = useRef([]);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  // Track changes to save
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const pushUndoState = useCallback((currentRoles) => {
    undoStackRef.current.push(JSON.parse(JSON.stringify(currentRoles)));
    if (undoStackRef.current.length > 30) undoStackRef.current.shift();
    redoStackRef.current = [];
    setCanUndo(true);
    setCanRedo(false);
    setHasUnsavedChanges(true);
  }, []);

  const handleDisconnectEdge = useCallback(
    async (childRoleId, parentRoleId = null) => {
      pushUndoState(roles);
      try {
        let updatedRoles;
        if (parentRoleId) {
          const res = await organizationService.removeParentConnection(
            roles,
            childRoleId,
            parentRoleId,
            initialActor
          );
          updatedRoles = res.roles;
        } else {
          const target = roles.find((r) => r.id === childRoleId);
          const firstParent = target?.parent_role_ids?.[0] || target?.parent_role_id;
          if (firstParent) {
            const res = await organizationService.removeParentConnection(
              roles,
              childRoleId,
              firstParent,
              initialActor
            );
            updatedRoles = res.roles;
          } else {
            updatedRoles = roles;
          }
        }
        setRoles(updatedRoles);
        setHasUnsavedChanges(true);
        toast.success('Connection deleted! Click Save to push to Supabase');
      } catch (err) {
        toast.error(err.message);
      }
    },
    [roles, pushUndoState, initialActor]
  );

  // ─────────────────────────────────────────────────────────────
  // INITIAL DATA FETCHING
  // ─────────────────────────────────────────────────────────────
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await storageEngine.initialize();
      const rawRoles = data.roles || [];
      const normalizedRoles = rawRoles.map((r) => {
        const parents = Array.isArray(r.metadata?.parent_role_ids) && r.metadata.parent_role_ids.length > 0
          ? r.metadata.parent_role_ids
          : (Array.isArray(r.parent_role_ids) && r.parent_role_ids.length > 0
            ? r.parent_role_ids
            : (r.parent_role_id ? [r.parent_role_id] : []));
        return {
          ...r,
          parent_role_id: parents[0] || null,
          parent_role_ids: parents,
        };
      });
      setRoles(normalizedRoles);
      setDepartments(data.departments || []);
      setEmployees(data.employees || []);
      setAuditLogs(data.auditLogs || []);
      setStorageMode(data.source === 'supabase' ? 'supabase' : 'local');
      setIsSupabaseReady(storageEngine.isTablesReady);
    } catch (err) {
      console.error('[useOrgChart] Error loading data:', err);
      toast.error('Failed to initialize organization data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ─────────────────────────────────────────────────────────────
  // EXPAND / COLLAPSE BRANCHES
  // ─────────────────────────────────────────────────────────────
  const toggleCollapse = useCallback((roleId) => {
    setCollapsedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(roleId)) {
        next.delete(roleId);
      } else {
        next.add(roleId);
      }
      return next;
    });
  }, []);

  // Calculate hidden node IDs based on collapsed parents
  const hiddenNodeIds = useMemo(() => {
    const hidden = new Set();
    collapsedNodes.forEach((collapsedId) => {
      const descendants = getRoleDescendants(roles, collapsedId);
      descendants.forEach((d) => hidden.add(d.id));
    });
    return hidden;
  }, [collapsedNodes, roles]);

  // ─────────────────────────────────────────────────────────────
  // REACT FLOW NODES & EDGES CALCULATION
  // ─────────────────────────────────────────────────────────────
  const childCountMap = useMemo(() => {
    const map = {};
    roles.forEach((r) => {
      if (r.parent_role_id) {
        map[r.parent_role_id] = (map[r.parent_role_id] || 0) + 1;
      }
    });
    return map;
  }, [roles]);

  const departmentMap = useMemo(() => {
    const map = {};
    departments.forEach((d) => {
      map[d.id] = d;
    });
    return map;
  }, [departments]);

  const employeeMap = useMemo(() => {
    const map = {};
    employees.forEach((e) => {
      map[e.id] = e;
    });
    return map;
  }, [employees]);

  // Filter & Search Matcher
  const isRoleMatchingFilter = useCallback(
    (role) => {
      const emp = role.employee_id ? employeeMap[role.employee_id] : null;
      const dept = role.department_id ? departmentMap[role.department_id] : null;

      if (filterDepartment !== 'ALL' && role.department_id !== filterDepartment) return false;
      if (filterCategory !== 'ALL' && role.category !== filterCategory) return false;
      if (filterStatus !== 'ALL' && role.status !== filterStatus) return false;
      if (filterVacantOnly && !role.is_vacant && role.employee_id) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const matchTitle = role.title.toLowerCase().includes(q);
      const matchEmpName = emp?.full_name?.toLowerCase().includes(q);
      const matchEmpCode = emp?.employee_code?.toLowerCase().includes(q);
      const matchDept = dept?.name?.toLowerCase().includes(q);

      return matchTitle || matchEmpName || matchEmpCode || matchDept;
    },
    [filterDepartment, filterCategory, filterStatus, filterVacantOnly, searchQuery, employeeMap, departmentMap]
  );

  // Controlled React Flow Nodes state
  const [nodes, setNodes] = useState([]);

  // Sync visible nodes when roles or visibility changes
  useEffect(() => {
    setNodes((prevNodes) => {
      const prevMap = new Map(prevNodes.map((n) => [n.id, n]));

      return roles
        .filter((r) => !hiddenNodeIds.has(r.id))
        .map((role) => {
          const prev = prevMap.get(role.id);
          const position = prev?.dragging
            ? prev.position
            : {
                x: role.position_x || 0,
                y: role.position_y || 0,
              };

          return {
            id: role.id,
            type: 'customRole',
            position,
            measured: prev?.measured,
            selected: prev?.selected,
            data: {
              role,
              childCount: childCountMap[role.id] || 0,
              isCollapsed: collapsedNodes.has(role.id),
              onToggleCollapse: toggleCollapse,
              onSelectRole: (r) => {
                setSelectedRole(r);
              },
            },
          };
        });
    });
  }, [roles, hiddenNodeIds, childCountMap, collapsedNodes, toggleCollapse]);

  // Generate Visible Edges (Supports Multi-Parent Connections)
  const edges = useMemo(() => {
    const list = [];
    const seen = new Set();

    roles.forEach((role) => {
      const parentIds = Array.isArray(role.parent_role_ids) && role.parent_role_ids.length > 0
        ? role.parent_role_ids
        : (role.parent_role_id ? [role.parent_role_id] : []);

      parentIds.forEach((parentId) => {
        if (!parentId) return;
        const edgeId = `edge-${parentId}-${role.id}`;
        if (seen.has(edgeId)) return;
        seen.add(edgeId);

        if (!hiddenNodeIds.has(role.id) && !hiddenNodeIds.has(parentId)) {
          list.push({
            id: edgeId,
            source: parentId,
            target: role.id,
            type: 'customEdge',
            animated: false,
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 14,
              height: 14,
              color: '#475569',
            },
            data: {
              childRoleId: role.id,
              parentRoleId: parentId,
              onDisconnect: () => {
                handleDisconnectEdge(role.id, parentId);
              },
            },
          });
        }
      });
    });
    return list;
  }, [roles, hiddenNodeIds, handleDisconnectEdge]);

  // ─────────────────────────────────────────────────────────────
  // REACT FLOW INTERACTION HANDLERS (uses applyNodeChanges)
  // ─────────────────────────────────────────────────────────────
  const onNodesChange = useCallback((changes) => {
    setNodes((nds) => applyNodeChanges(changes, nds));

    let hasPositionUpdate = false;
    const positionMap = new Map();

    changes.forEach((change) => {
      if (change.type === 'position' && change.position) {
        positionMap.set(change.id, {
          x: Math.round(change.position.x),
          y: Math.round(change.position.y),
        });
        if (!change.dragging) {
          hasPositionUpdate = true;
        }
      }
    });

    if (hasPositionUpdate) {
      setRoles((currentRoles) =>
        currentRoles.map((r) => {
          const newPos = positionMap.get(r.id);
          return newPos ? { ...r, position_x: newPos.x, position_y: newPos.y } : r;
        })
      );
      setHasUnsavedChanges(true);
    }
  }, []);

  const onEdgesChange = useCallback(
    (changes) => {
      changes.forEach((change) => {
        if (change.type === 'remove') {
          const targetEdge = edges.find((e) => e.id === change.id);
          if (targetEdge?.data?.childRoleId && targetEdge?.data?.parentRoleId) {
            handleDisconnectEdge(targetEdge.data.childRoleId, targetEdge.data.parentRoleId);
          } else {
            const parts = change.id.split('-');
            const childId = parts[parts.length - 1];
            const parentId = parts[parts.length - 2];
            if (childId) {
              handleDisconnectEdge(childId, parentId || null);
            }
          }
        }
      });
    },
    [edges, handleDisconnectEdge]
  );

  const onConnect = useCallback(
    async (connection) => {
      const sourceId = connection.source; // New parent / Manager
      const targetId = connection.target; // Child / Subordinate

      if (sourceId === targetId) {
        toast.error('A role cannot connect to itself.');
        return;
      }

      // Check if target already has source as a parent
      const target = roles.find((r) => r.id === targetId);
      if (!target) return;

      const currentParents = Array.isArray(target.parent_role_ids) && target.parent_role_ids.length > 0
        ? target.parent_role_ids
        : (target.parent_role_id ? [target.parent_role_id] : []);

      if (currentParents.includes(sourceId)) {
        toast('These roles are already connected.', { icon: 'ℹ️' });
        return;
      }

      // Validate circular hierarchy
      const check = validateReportingRelationship(roles, targetId, sourceId);
      if (!check.valid) {
        toast.error(check.error, { duration: 4000 });
        return;
      }

      pushUndoState(roles);

      try {
        const { roles: updated } = await organizationService.addParentConnection(
          roles,
          targetId,
          sourceId,
          initialActor
        );
        setRoles(updated);
        setHasUnsavedChanges(true);
        toast.success('Connection added! Click Save to push to Supabase');
      } catch (err) {
        toast.error(err.message);
      }
    },
    [roles, pushUndoState, initialActor]
  );

  // ─────────────────────────────────────────────────────────────
  // AUTO LAYOUT & AUTO ALIGN
  // ─────────────────────────────────────────────────────────────
  const applyAutoLayout = useCallback(
    (direction = 'TB') => {
      pushUndoState(roles);
      const { nodes: layouted } = getAutoLayoutedElements(nodes, edges, direction);

      const positionsMap = {};
      layouted.forEach((n) => {
        positionsMap[n.id] = { x: n.position.x, y: n.position.y };
      });

      // Synchronously update controlled React Flow nodes
      setNodes((currentNodes) =>
        currentNodes.map((n) => {
          const pos = positionsMap[n.id];
          return pos ? { ...n, position: pos } : n;
        })
      );

      const updatedRoles = roles.map((r) => {
        if (positionsMap[r.id]) {
          return {
            ...r,
            position_x: positionsMap[r.id].x,
            position_y: positionsMap[r.id].y,
          };
        }
        return r;
      });

      setRoles(updatedRoles);
      storageEngine.persistRoles(updatedRoles);
      setHasUnsavedChanges(true);
      toast.success('Hierarchical layout applied (Click Save to push to Supabase)');
    },
    [nodes, edges, roles, pushUndoState]
  );

  // ─────────────────────────────────────────────────────────────
  // UNDO & REDO
  // ─────────────────────────────────────────────────────────────
  const handleUndo = useCallback(() => {
    if (undoStackRef.current.length === 0) return;
    const previous = undoStackRef.current.pop();
    redoStackRef.current.push(JSON.parse(JSON.stringify(roles)));
    setRoles(previous);
    storageEngine.persistRoles(previous);
    setHasUnsavedChanges(true);
    setCanUndo(undoStackRef.current.length > 0);
    setCanRedo(true);
    toast('Undo organizational change', { icon: '↩️' });
  }, [roles]);

  const handleRedo = useCallback(() => {
    if (redoStackRef.current.length === 0) return;
    const next = redoStackRef.current.pop();
    undoStackRef.current.push(JSON.parse(JSON.stringify(roles)));
    setRoles(next);
    storageEngine.persistRoles(next);
    setHasUnsavedChanges(true);
    setCanUndo(true);
    setCanRedo(redoStackRef.current.length > 0);
    toast('Redo organizational change', { icon: '↪️' });
  }, [roles]);

  // ─────────────────────────────────────────────────────────────
  // PERSISTENCE & SYNC (ONLY PUSHES TO SUPABASE ON SAVE BUTTON)
  // ─────────────────────────────────────────────────────────────
  const handleSaveChanges = useCallback(async () => {
    try {
      toast.loading('Saving changes to Supabase Cloud...', { id: 'save-toast' });
      const res = await storageEngine.saveToSupabase({ roles });
      if (res.success) {
        setHasUnsavedChanges(false);
        toast.success(`Successfully saved ${res.count} positions to Supabase!`, { id: 'save-toast' });
      } else {
        toast.error(`Save failed: ${res.error}`, { id: 'save-toast' });
      }
    } catch (err) {
      toast.error('Failed to save changes: ' + err.message, { id: 'save-toast' });
    }
  }, [roles]);

  const syncToSupabaseCloud = useCallback(async () => {
    toast.loading('Synchronizing hierarchy to Supabase...', { id: 'sync-toast' });
    const result = await storageEngine.syncToSupabase({
      roles,
      departments,
      employees,
      auditLogs,
    });
    if (result.success) {
      setStorageMode('supabase');
      setIsSupabaseReady(true);
      toast.success(`Successfully synchronized ${result.count} positions to Supabase!`, { id: 'sync-toast' });
    } else {
      toast.error(`Sync error: ${result.error}`, { id: 'sync-toast' });
    }
  }, [roles, departments, employees, auditLogs]);

  // ─────────────────────────────────────────────────────────────
  // CRUD WRAPPERS
  // ─────────────────────────────────────────────────────────────
  const addRole = useCallback(
    async (roleData) => {
      pushUndoState(roles);
      try {
        let posX = roleData.position_x;
        let posY = roleData.position_y;
        if (posX === undefined || posY === undefined || (posX === 0 && posY === 0)) {
          if (roleData.parent_role_id) {
            const parent = roles.find((r) => r.id === roleData.parent_role_id);
            if (parent) {
              const siblings = roles.filter((r) => r.parent_role_id === roleData.parent_role_id);
              const siblingIndex = siblings.length;
              const spacing = 300;
              posX = (parent.position_x || 200) + (siblingIndex * spacing);
              posY = (parent.position_y || 50) + 210;
            } else {
              posX = 400;
              posY = 200;
            }
          } else {
            const topRoles = roles.filter((r) => !r.parent_role_id);
            posX = topRoles.length > 0 ? (topRoles[topRoles.length - 1].position_x || 200) + 320 : 200;
            posY = 50;
          }
        }
        const enriched = { ...roleData, position_x: posX, position_y: posY };
        const { role, roles: updated } = await organizationService.createRole(roles, enriched, initialActor);
        setRoles(updated);
        setSelectedRole(role);
        setHasUnsavedChanges(true);
        toast.success(`Position "${role.title}" created! Click Save to push to Supabase`);
        return role;
      } catch (err) {
        toast.error(err.message);
        throw err;
      }
    },
    [roles, pushUndoState, initialActor]
  );

  const updateRole = useCallback(
    async (roleId, updates) => {
      pushUndoState(roles);
      try {
        const { role, roles: updated } = await organizationService.updateRole(roles, roleId, updates, initialActor);
        setRoles(updated);
        if (selectedRole?.id === roleId) setSelectedRole(role);
        setHasUnsavedChanges(true);
        toast.success(`Position "${role.title}" updated! Click Save to push to Supabase`);
        return role;
      } catch (err) {
        toast.error(err.message);
        throw err;
      }
    },
    [roles, pushUndoState, selectedRole, initialActor]
  );

  const deleteRole = useCallback(
    async (roleId) => {
      const target = roles.find((r) => r.id === roleId);
      if (!target) return;
      if (isProtectedRole(target)) {
        toast.error(`Enterprise Policy: "${target.title}" is protected and cannot be deleted.`);
        return;
      }

      pushUndoState(roles);
      try {
        const { roles: updated } = await organizationService.deleteRole(roles, roleId, initialActor);
        setRoles(updated);
        if (selectedRole?.id === roleId) setSelectedRole(null);
        setHasUnsavedChanges(true);
        toast.success(`Position "${target.title}" removed! Click Save to push to Supabase`);
      } catch (err) {
        toast.error(err.message);
      }
    },
    [roles, pushUndoState, selectedRole, initialActor]
  );

  const duplicateRole = useCallback(
    async (roleId) => {
      pushUndoState(roles);
      try {
        const { role, roles: updated } = await organizationService.duplicateRole(roles, roleId, initialActor);
        setRoles(updated);
        setHasUnsavedChanges(true);
        toast.success(`Duplicated position: "${role.title}"! Click Save to push to Supabase`);
        return role;
      } catch (err) {
        toast.error(err.message);
      }
    },
    [roles, pushUndoState, initialActor]
  );

  const assignEmployeeToRole = useCallback(
    async (roleId, employeeId) => {
      pushUndoState(roles);
      try {
        const { role, roles: updated } = await organizationService.assignEmployee(
          roles,
          roleId,
          employeeId,
          initialActor
        );
        setRoles(updated);
        if (selectedRole?.id === roleId) setSelectedRole(role);
        setHasUnsavedChanges(true);
        toast.success('Employee assignment updated! Click Save to push to Supabase');
        return role;
      } catch (err) {
        toast.error(err.message);
      }
    },
    [roles, pushUndoState, selectedRole, initialActor]
  );

  const addDepartment = useCallback(
    async (deptData) => {
      try {
        const { department, departments: updated } = await organizationService.createDepartment(
          departments,
          deptData,
          initialActor
        );
        setDepartments(updated);
        toast.success(`Department "${department.name}" added!`);
        return department;
      } catch (err) {
        toast.error(err.message);
        throw err;
      }
    },
    [departments, initialActor]
  );

  const updateDepartment = useCallback(
    async (deptId, updates) => {
      try {
        const { department, departments: updated } = await organizationService.updateDepartment(
          departments,
          deptId,
          updates,
          initialActor
        );
        setDepartments(updated);
        toast.success(`Department "${department.name}" updated!`);
        return department;
      } catch (err) {
        toast.error(err.message);
        throw err;
      }
    },
    [departments, initialActor]
  );

  const deleteDepartment = useCallback(
    async (deptId) => {
      try {
        const { departments: updatedDepts, roles: updatedRoles } = await organizationService.deleteDepartment(
          departments,
          roles,
          deptId,
          initialActor
        );
        setDepartments(updatedDepts);
        setRoles(updatedRoles);
        toast.success('Department removed and roles unlinked');
      } catch (err) {
        toast.error(err.message);
      }
    },
    [departments, roles, initialActor]
  );

  const addEmployee = useCallback(
    async (empData) => {
      try {
        const { employee, employees: updated } = await organizationService.createEmployee(
          employees,
          empData,
          initialActor
        );
        setEmployees(updated);
        toast.success(`Employee "${employee.full_name}" registered!`);
        return employee;
      } catch (err) {
        toast.error(err.message);
        throw err;
      }
    },
    [employees, initialActor]
  );

  const updateEmployee = useCallback(
    async (empId, updates) => {
      try {
        const { employee, employees: updated } = await organizationService.updateEmployee(
          employees,
          empId,
          updates,
          initialActor
        );
        setEmployees(updated);
        if (selectedEmployee?.id === empId) setSelectedEmployee(employee);
        toast.success(`Employee "${employee.full_name}" updated!`);
        return employee;
      } catch (err) {
        toast.error(err.message);
        throw err;
      }
    },
    [employees, selectedEmployee, initialActor]
  );

  return {
    loading,
    storageMode,
    isSupabaseReady,
    roles,
    departments,
    employees,
    auditLogs,
    nodes,
    edges,
    selectedRole,
    setSelectedRole,
    selectedEmployee,
    setSelectedEmployee,
    onNodesChange,
    onEdgesChange,
    onConnect,
    handleDisconnectEdge,
    applyAutoLayout,
    canUndo,
    canRedo,
    handleUndo,
    handleRedo,
    hasUnsavedChanges,
    handleSaveChanges,
    syncToSupabaseCloud,
    addRole,
    updateRole,
    deleteRole,
    duplicateRole,
    assignEmployeeToRole,
    addDepartment,
    updateDepartment,
    deleteDepartment,
    addEmployee,
    updateEmployee,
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
    toggleCollapse,
  };
}
