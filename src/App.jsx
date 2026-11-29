import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { useOrgChart } from './hooks/useOrgChart';
import Header from './components/Navbar/Header';
import OrgChartCanvas from './components/Chart/OrgChartCanvas';
import RoleModal from './components/Modals/RoleModal';
import EmployeeDrawer from './components/Panels/EmployeeDrawer';
import ExportModal from './components/Modals/ExportModal';
import MigrationModal from './components/Modals/MigrationModal';
import ShareModal from './components/Modals/ShareModal';
import UnlockModal from './components/Modals/UnlockModal';

export default function App() {
  // View-Only mode is the default state for viewers. Password "7686" unlocks editing.
  const [isReadOnly, setIsReadOnly] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('view') === 'readonly') return true;
      return sessionStorage.getItem('xpool_edit_unlocked') !== 'true';
    }
    return true;
  });

  const [isUnlockModalOpen, setIsUnlockModalOpen] = useState(false);

  const handleUnlockSuccess = () => {
    setIsReadOnly(false);
    sessionStorage.setItem('xpool_edit_unlocked', 'true');
    toast.success('Edit mode unlocked!');
  };

  const handleLock = () => {
    setIsReadOnly(true);
    sessionStorage.removeItem('xpool_edit_unlocked');
    toast('Locked in View-Only mode', { icon: '🔒' });
  };

  // Org Chart data & operations hook
  const {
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
  } = useOrgChart('System Admin');

  // Canvas Actions Ref (Fit Screen, Focus Founder, etc.)
  const canvasActionsRef = useRef(null);

  // Simplified Role Modal state
  const [roleModalState, setRoleModalState] = useState({
    isOpen: false,
    role: null,
    defaultParentId: null,
  });

  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isMigrationModalOpen, setIsMigrationModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  // Selected role state
  // (Drawer removed to keep UI 100% focused on container cards and titles)

  // Derived drawer details
  const drawerData = useMemo(() => {
    if (!selectedRole) return null;

    const emp = selectedRole.employee_id
      ? employees.find((e) => e.id === selectedRole.employee_id)
      : null;

    const dept = selectedRole.department_id
      ? departments.find((d) => d.id === selectedRole.department_id)
      : null;

    const parentRole = selectedRole.parent_role_id
      ? roles.find((r) => r.id === selectedRole.parent_role_id)
      : null;

    const parentEmployee = parentRole?.employee_id
      ? employees.find((e) => e.id === parentRole.employee_id)
      : null;

    const subordinates = roles
      .filter((r) => r.parent_role_id === selectedRole.id)
      .map((childRole) => ({
        role: childRole,
        employee: childRole.employee_id
          ? employees.find((e) => e.id === childRole.employee_id)
          : null,
      }));

    return {
      role: selectedRole,
      employee: emp,
      department: dept,
      parentRole,
      parentEmployee,
      subordinates,
    };
  }, [selectedRole, roles, employees, departments]);

  // Quick action helpers
  const handleOpenAddRole = (defaultParentId = null) => {
    setRoleModalState({
      isOpen: true,
      role: null,
      defaultParentId,
    });
  };

  const handleOpenEditRole = (role) => {
    setRoleModalState({
      isOpen: true,
      role,
      defaultParentId: null,
    });
  };

  const handleVacateRole = async (roleId) => {
    try {
      await updateRole(roleId, { employee_id: null, is_vacant: true });
      toast.success('Container set to open / unassigned position.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleRoleModalSubmit = async (payload) => {
    if (roleModalState.role) {
      await updateRole(roleModalState.role.id, payload);
    } else {
      await addRole(payload);
    }
  };

  const totalRoles = roles.length;
  const vacantRoles = roles.filter((r) => r.is_vacant || !r.employee_id).length;

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-amber-400 selection:text-slate-950 overflow-hidden">
      {/* Global Notifications */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '16px',
            background: '#111111',
            color: '#FFFFFF',
            fontSize: '13px',
            fontWeight: '600',
            padding: '12px 18px',
            boxShadow: '0 15px 30px rgba(0,0,0,0.2)',
          },
          success: {
            iconTheme: { primary: '#FFC400', secondary: '#111111' },
          },
          error: {
            iconTheme: { primary: '#EF4444', secondary: '#FFFFFF' },
          },
        }}
      />

      {/* Sleek Top Navigation Header */}
      <Header
        onAddRole={() => handleOpenAddRole()}
        onAutoLayout={() => applyAutoLayout('TB')}
        onFitScreen={() => canvasActionsRef.current?.fitScreen?.()}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={handleUndo}
        onRedo={handleRedo}
        hasUnsavedChanges={hasUnsavedChanges}
        onSaveChanges={handleSaveChanges}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onOpenMigrationModal={() => setIsMigrationModalOpen(true)}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        storageMode={storageMode}
        isSupabaseReady={isSupabaseReady}
        isReadOnly={isReadOnly}
        onUnlock={() => setIsUnlockModalOpen(true)}
        onLock={handleLock}
      />

      {/* Main View: 100% Dedicated Interactive Org Chart Canvas */}
      <main className="flex-1 relative w-full h-[calc(100vh-64px)] overflow-hidden">
        {loading ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center bg-white">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 animate-spin flex items-center justify-center font-bold text-slate-950 mb-4 shadow-lg shadow-amber-400/30">
              XP
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              Loading XPOOL Organization Chart...
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Synchronizing hierarchy containers with Supabase Cloud
            </p>
          </div>
        ) : (
          <OrgChartCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDisconnectEdge={handleDisconnectEdge}
            onSelectRole={(role) => setSelectedRole(role)}
            onAddSubordinate={(parentRole) => handleOpenAddRole(parentRole.id)}
            onEditRole={(role) => handleOpenEditRole(role)}
            onDeleteRole={(roleId) => deleteRole(roleId)}
            onDuplicateRole={(roleId) => duplicateRole(roleId)}
            onAssignEmployee={(role) => handleOpenEditRole(role)}
            applyAutoLayout={applyAutoLayout}
            canUndo={canUndo}
            canRedo={canRedo}
            onUndo={handleUndo}
            onRedo={handleRedo}
            hasUnsavedChanges={hasUnsavedChanges}
            onSaveChanges={handleSaveChanges}
            isReadOnly={isReadOnly}
            totalRoles={totalRoles}
            vacantRoles={vacantRoles}
            canvasActionsRef={canvasActionsRef}
          />
        )}
      </main>

      {/* Simplified Role Container Modal (Title focused) */}
      <RoleModal
        isOpen={roleModalState.isOpen}
        onClose={() => setRoleModalState({ isOpen: false, role: null, defaultParentId: null })}
        onSubmit={handleRoleModalSubmit}
        onDelete={deleteRole}
        initialRole={roleModalState.role}
        roles={roles}
        employees={employees}
        defaultParentId={roleModalState.defaultParentId}
      />

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        roles={roles}
        departments={departments}
        employees={employees}
      />

      {/* Migration / SQL Schema Modal */}
      <MigrationModal
        isOpen={isMigrationModalOpen}
        onClose={() => setIsMigrationModalOpen(false)}
        onSyncToSupabase={syncToSupabaseCloud}
        onTriggerCloudSync={syncToSupabaseCloud}
        storageMode={storageMode}
        isSupabaseReady={isSupabaseReady}
      />

      {/* Share View Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

      {/* Unlock to Edit Modal (PIN: 7686) */}
      <UnlockModal
        isOpen={isUnlockModalOpen}
        onClose={() => setIsUnlockModalOpen(false)}
        onUnlockSuccess={handleUnlockSuccess}
      />
    </div>
  );
}
