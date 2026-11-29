import React, { useState } from 'react';
import {
  History,
  Shield,
  Search,
  Filter,
  Clock,
  Download,
  ChevronDown,
  ChevronRight,
  FileText,
  User,
} from 'lucide-react';

export default function AuditLogsView({ auditLogs = [] }) {
  const [search, setSearch] = useState('');
  const [filterAction, setFilterAction] = useState('ALL');
  const [expandedLogId, setExpandedLogId] = useState(null);

  const filteredLogs = auditLogs.filter((log) => {
    if (filterAction !== 'ALL' && log.action !== filterAction) return false;
    if (!search.trim()) return true;

    const q = search.toLowerCase();
    const actionStr = (log.action || '').toLowerCase();
    const actorStr = (log.performed_by || '').toLowerCase();
    const entityStr = (log.entity_type || '').toLowerCase();

    return actionStr.includes(q) || actorStr.includes(q) || entityStr.includes(q);
  });

  const exportLogsAsJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(auditLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `xpool_organization_audit_logs_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const getActionBadge = (action) => {
    if (action.includes('CREATE')) {
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    }
    if (action.includes('DELETE')) {
      return 'bg-red-100 text-red-800 border-red-200';
    }
    if (action.includes('ASSIGN')) {
      return 'bg-amber-100 text-amber-900 border-amber-300';
    }
    if (action.includes('UPDATE')) {
      return 'bg-blue-100 text-blue-800 border-blue-200';
    }
    return 'bg-slate-100 text-slate-800 border-slate-200';
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight font-heading">
            Enterprise Audit Trail & Change Logs
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Cryptographically timestamped record of every organizational role, hierarchy, and department mutation
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actions or actors..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
            />
          </div>

          <select
            value={filterAction}
            onChange={(e) => setFilterAction(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="ALL">All Actions</option>
            <option value="CREATE_ROLE">Create Role</option>
            <option value="UPDATE_ROLE">Update Role</option>
            <option value="DELETE_ROLE">Delete Role</option>
            <option value="ASSIGN_EMPLOYEE">Assign Employee</option>
            <option value="CREATE_DEPARTMENT">Create Department</option>
            <option value="UPDATE_DEPARTMENT">Update Department</option>
          </select>

          <button
            onClick={exportLogsAsJSON}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
          >
            <Download size={14} />
            <span>Export Audit Trail</span>
          </button>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200/80 text-slate-500 uppercase tracking-wider font-extrabold text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Timestamp</th>
                <th className="px-5 py-3.5">Action</th>
                <th className="px-5 py-3.5">Entity Type</th>
                <th className="px-5 py-3.5">Performed By</th>
                <th className="px-5 py-3.5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredLogs.map((log) => {
                const isExpanded = expandedLogId === log.id;
                const formattedTime = new Date(log.created_at || Date.now()).toLocaleString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                });

                return (
                  <React.Fragment key={log.id}>
                    <tr
                      onClick={() => setExpandedLogId(isExpanded ? null : log.id)}
                      className="hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      {/* Timestamp */}
                      <td className="px-5 py-3.5 whitespace-nowrap text-slate-500 font-mono text-[11px]">
                        <div className="flex items-center gap-1.5">
                          <Clock size={12} className="text-slate-400" />
                          <span>{formattedTime}</span>
                        </div>
                      </td>

                      {/* Action */}
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getActionBadge(
                            log.action
                          )}`}
                        >
                          {log.action}
                        </span>
                      </td>

                      {/* Entity */}
                      <td className="px-5 py-3.5 whitespace-nowrap font-bold text-slate-800 uppercase text-[10px] tracking-wider">
                        {log.entity_type}
                      </td>

                      {/* Performed By */}
                      <td className="px-5 py-3.5 whitespace-nowrap text-slate-700">
                        <div className="flex items-center gap-1.5">
                          <User size={13} className="text-slate-400" />
                          <span className="font-semibold">{log.performed_by || 'System Admin'}</span>
                        </div>
                      </td>

                      {/* Details Expander */}
                      <td className="px-5 py-3.5 text-right">
                        <button className="text-slate-400 hover:text-slate-700">
                          {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        </button>
                      </td>
                    </tr>

                    {/* Expanded Payload Diff Row */}
                    {isExpanded && (
                      <tr className="bg-slate-50/80">
                        <td colSpan={5} className="px-5 py-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                            {log.old_value && (
                              <div className="bg-white p-3 rounded-xl border border-slate-200">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                  Previous State:
                                </span>
                                <pre className="text-[11px] text-slate-700 overflow-x-auto max-h-40">
                                  {JSON.stringify(log.old_value, null, 2)}
                                </pre>
                              </div>
                            )}

                            <div className="bg-white p-3 rounded-xl border border-slate-200">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block mb-1">
                                New / Mutated State:
                              </span>
                              <pre className="text-[11px] text-slate-700 overflow-x-auto max-h-40">
                                {JSON.stringify(log.new_value, null, 2)}
                              </pre>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
