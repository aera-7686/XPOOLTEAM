import React from 'react';
import {
  X,
  FileImage,
  FileText,
  FileJson,
  Printer,
  Download,
  CheckCircle,
} from 'lucide-react';
import {
  exportOrgChartAsPNG,
  exportOrgChartAsPDF,
  exportHierarchyAsJSON,
  printOrgChart,
} from '../../services/exportService';

export default function ExportModal({
  isOpen,
  onClose,
  data,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-sm">
              <Download size={18} />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                Export & Print Organization Chart
              </h3>
              <p className="text-xs text-slate-500">
                Choose format for presentations, HR documentation or reporting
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

        <div className="p-6 space-y-3">
          {/* Export PNG */}
          <button
            onClick={() => {
              exportOrgChartAsPNG();
              onClose();
            }}
            className="w-full p-4 rounded-2xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/30 transition-all flex items-center gap-3.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <FileImage size={20} />
            </div>
            <div className="flex-1">
              <div className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">
                High-Resolution Image (PNG)
              </div>
              <p className="text-xs text-slate-500">
                2x pixel density, transparent background suitable for slide decks and graphics.
              </p>
            </div>
          </button>

          {/* Export PDF */}
          <button
            onClick={() => {
              exportOrgChartAsPDF();
              onClose();
            }}
            className="w-full p-4 rounded-2xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/30 transition-all flex items-center gap-3.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <FileText size={20} />
            </div>
            <div className="flex-1">
              <div className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">
                Corporate Document (PDF)
              </div>
              <p className="text-xs text-slate-500">
                Landscape A3 format with official XPOOL enterprise header and timestamp.
              </p>
            </div>
          </button>

          {/* Export JSON */}
          <button
            onClick={() => {
              exportHierarchyAsJSON(data);
              onClose();
            }}
            className="w-full p-4 rounded-2xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/30 transition-all flex items-center gap-3.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <FileJson size={20} />
            </div>
            <div className="flex-1">
              <div className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">
                Normalized Data Backup (JSON)
              </div>
              <p className="text-xs text-slate-500">
                Raw JSON data with complete hierarchy, roles, departments and employees.
              </p>
            </div>
          </button>

          {/* Print Friendly */}
          <button
            onClick={() => {
              printOrgChart();
              onClose();
            }}
            className="w-full p-4 rounded-2xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/30 transition-all flex items-center gap-3.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Printer size={20} />
            </div>
            <div className="flex-1">
              <div className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">
                Print Diagram
              </div>
              <p className="text-xs text-slate-500">
                Optimized high-contrast layout for office printing and paper archiving.
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
