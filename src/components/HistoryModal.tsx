import React, { useState } from 'react';
import { 
  History, 
  Trash2, 
  FolderOpen, 
  Copy, 
  X, 
  Calendar, 
  Layers, 
  Scale, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { ArchitectureReport } from '../types';

interface HistoryModalProps {
  reports: ArchitectureReport[];
  isOpen: boolean;
  onClose: () => void;
  onSelectReport: (report: ArchitectureReport) => void;
  onDeleteReport: (id: string) => void;
  onCloneReport: (report: ArchitectureReport) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  reports,
  isOpen,
  onClose,
  onSelectReport,
  onDeleteReport,
  onCloneReport
}) => {
  const [compareReportIds, setCompareReportIds] = useState<string[]>([]);

  if (!isOpen) return null;

  const toggleCompare = (id: string) => {
    setCompareReportIds(prev => {
      if (prev.includes(id)) return prev.filter(i => i !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const reportA = reports.find(r => r.id === compareReportIds[0]);
  const reportB = reports.find(r => r.id === compareReportIds[1]);

  return (
    <div id="history-modal-overlay" className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-white">
              <History className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Architecture Blueprint History</h3>
              <p className="text-xs text-slate-300">Review saved solution recommendations or compare trade-offs side-by-side</p>
            </div>
          </div>

          <button
            id="btn-close-history-modal"
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-[#F8FAFC]">
          
          {/* Side-by-Side Comparison Box if 2 selected */}
          {reportA && reportB && (
            <div className="bg-slate-900 text-white border-l-8 border-indigo-600 rounded-xl p-5 space-y-4 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 flex items-center">
                  <Scale className="w-4 h-4 mr-1.5 text-indigo-400" /> Side-by-Side Blueprint Comparison
                </span>
                <button
                  type="button"
                  onClick={() => setCompareReportIds([])}
                  className="text-xs text-indigo-300 hover:text-white underline font-medium"
                >
                  Clear Comparison
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                {/* Report A */}
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2">
                  <span className="text-[10px] text-indigo-400 font-mono uppercase font-bold block">Architectural Blueprint A</span>
                  <h4 className="font-bold text-sm text-white">{reportA.requirements.title}</h4>
                  <span className="inline-block bg-indigo-600 text-white px-2 py-0.5 rounded text-[10px] font-bold">
                    {reportA.recommendedPattern}
                  </span>
                  <p className="text-slate-300 text-[11px] line-clamp-2 font-normal">{reportA.executiveSummary}</p>
                  <div className="text-[10px] text-slate-400 font-mono pt-2 border-t border-slate-800">
                    Est. Timeline: {reportA.totalEstimatedWeeks} Weeks | Tech Stack: {reportA.techStack.length} Items
                  </div>
                </div>

                {/* Report B */}
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2">
                  <span className="text-[10px] text-emerald-400 font-mono uppercase font-bold block">Architectural Blueprint B</span>
                  <h4 className="font-bold text-sm text-white">{reportB.requirements.title}</h4>
                  <span className="inline-block bg-emerald-600 text-white px-2 py-0.5 rounded text-[10px] font-bold">
                    {reportB.recommendedPattern}
                  </span>
                  <p className="text-slate-300 text-[11px] line-clamp-2 font-normal">{reportB.executiveSummary}</p>
                  <div className="text-[10px] text-slate-400 font-mono pt-2 border-t border-slate-800">
                    Est. Timeline: {reportB.totalEstimatedWeeks} Weeks | Tech Stack: {reportB.techStack.length} Items
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* History List */}
          {reports.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No saved architecture blueprints found. Create your first project recommendation!
            </div>
          ) : (
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                Saved Projects ({reports.length})
              </span>

              {reports.map((report) => {
                const isCompared = compareReportIds.includes(report.id);

                return (
                  <div
                    key={report.id}
                    id={`history-item-${report.id}`}
                    className={`bg-white border border-l-4 border-indigo-600 rounded-xl p-4 shadow-xs transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isCompared ? 'ring-2 ring-indigo-600 bg-indigo-50/20' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-slate-900 text-sm">{report.requirements.title}</h4>
                        <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-bold border border-slate-200 uppercase tracking-wider">
                          {report.requirements.domain}
                        </span>
                        <span className="bg-indigo-50 text-indigo-700 text-[10px] px-2 py-0.5 rounded font-bold border border-indigo-200 uppercase tracking-wider">
                          {report.recommendedPattern}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-1">{report.requirements.description}</p>
                      <div className="text-[10px] text-slate-400 font-mono flex items-center space-x-3 pt-1">
                        <span>Created: {new Date(report.createdAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{report.totalEstimatedWeeks} Weeks</span>
                        <span>•</span>
                        <span>{report.techStack.length} Stack Components</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        type="button"
                        id={`btn-toggle-compare-${report.id}`}
                        onClick={() => toggleCompare(report.id)}
                        className={`text-xs px-3 py-1.5 rounded border font-bold transition ${
                          isCompared
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {isCompared ? 'Comparing' : 'Compare'}
                      </button>

                      <button
                        type="button"
                        id={`btn-load-report-${report.id}`}
                        onClick={() => {
                          onSelectReport(report);
                          onClose();
                        }}
                        className="text-xs bg-indigo-600 text-white hover:bg-indigo-700 px-3 py-1.5 rounded font-bold transition flex items-center space-x-1 shadow-xs"
                      >
                        <FolderOpen className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>

                      <button
                        type="button"
                        id={`btn-delete-report-${report.id}`}
                        onClick={() => onDeleteReport(report.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
