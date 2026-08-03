import React, { useState, useEffect } from 'react';
import { 
  ProjectRequirements, 
  ArchitectureReport, 
  UserProfile 
} from './types';
import { ARCHITECTURE_PRESETS } from './data/presets';
import { generateStarterCodeBundle } from './data/codeTemplates';
import { Navbar } from './components/Navbar';
import { ProjectForm } from './components/ProjectForm';
import { ArchitectureDashboard } from './components/ArchitectureDashboard';
import { ArchitectChat } from './components/ArchitectChat';
import { HistoryModal } from './components/HistoryModal';
import { ReportPdfView } from './components/ReportPdfView';

const STORAGE_KEY_HISTORY = 'ai_architect_history_v1';
const STORAGE_KEY_PROFILE = 'ai_architect_profile_v1';

export default function App() {
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      name: 'Architect Engineer',
      role: 'Enterprise Architect',
      organization: 'Global Tech Inc'
    };
  });

  const [historyReports, setHistoryReports] = useState<ArchitectureReport[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HISTORY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  const [activeReport, setActiveReport] = useState<ArchitectureReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Modals & Drawers State
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState<boolean>(false);
  const [formPresetOverride, setFormPresetOverride] = useState<Partial<ProjectRequirements> | null>(null);

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(userProfile));
    } catch (e) {}
  }, [userProfile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(historyReports));
    } catch (e) {}
  }, [historyReports]);

  // Generate Architecture Callback
  const handleGenerateArchitecture = async (requirements: ProjectRequirements) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/architect/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requirements)
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to generate architecture recommendation');
      }

      // Generate code files locally using starter bundle template
      const fullReport: ArchitectureReport = {
        ...data,
        generatedCodeFiles: generateStarterCodeBundle(data)
      };

      // Save to History & Active
      setHistoryReports(prev => [fullReport, ...prev.filter(r => r.id !== fullReport.id)]);
      setActiveReport(fullReport);
    } catch (err: any) {
      console.error('Error generating architecture:', err);
      setErrorMessage(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = ARCHITECTURE_PRESETS.find(p => p.id === presetId);
    if (preset && preset.requirements) {
      setFormPresetOverride(preset.requirements);
      setActiveReport(null);
    }
  };

  const handleDeleteReport = (id: string) => {
    setHistoryReports(prev => prev.filter(r => r.id !== id));
    if (activeReport?.id === id) {
      setActiveReport(null);
    }
  };

  const handleCloneReport = (report: ArchitectureReport) => {
    setFormPresetOverride(report.requirements);
    setActiveReport(null);
    setIsHistoryOpen(false);
  };

  return (
    <div id="app-root-wrapper" className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 flex flex-col selection:bg-indigo-600 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onNewProject={() => {
          setActiveReport(null);
          setFormPresetOverride(null);
        }}
        onSelectPreset={handleSelectPreset}
        activeReportCount={historyReports.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 bg-[#F8FAFC] text-slate-900">
        
        {/* Error Alert Bar */}
        {errorMessage && (
          <div className="max-w-4xl mx-auto mt-4 px-4">
            <div className="bg-red-50 border-l-4 border-red-600 text-red-900 p-4 rounded-r-xl text-xs flex items-center justify-between shadow-xs">
              <span className="font-bold">⚠️ {errorMessage}</span>
              <button
                type="button"
                onClick={() => setErrorMessage(null)}
                className="font-bold text-red-700 hover:text-red-900 ml-2"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* View Switcher: Requirements Form OR Architecture Dashboard */}
        {activeReport ? (
          <ArchitectureDashboard
            report={activeReport}
            onEditRequirements={() => {
              setFormPresetOverride(activeReport.requirements);
              setActiveReport(null);
            }}
            onOpenChat={() => setIsChatOpen(true)}
            onOpenPdfReport={() => setIsPdfModalOpen(true)}
          />
        ) : (
          <ProjectForm
            onSubmit={handleGenerateArchitecture}
            isLoading={isLoading}
            initialRequirements={formPresetOverride || undefined}
          />
        )}

      </main>

      {/* AI Architect Chat Drawer */}
      {activeReport && (
        <ArchitectChat
          report={activeReport}
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
        />
      )}

      {/* Saved Reports History Modal */}
      <HistoryModal
        reports={historyReports}
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        onSelectReport={(rep) => {
          setActiveReport(rep);
          setIsHistoryOpen(false);
        }}
        onDeleteReport={handleDeleteReport}
        onCloneReport={handleCloneReport}
      />

      {/* Export Printable PDF Report Modal */}
      {activeReport && isPdfModalOpen && (
        <ReportPdfView
          report={activeReport}
          onClose={() => setIsPdfModalOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 text-slate-500 text-xs py-5 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-medium text-slate-600">© 2026 ARCHITECT.AI • Geometric Solution System Recommendation Engine</p>
          <p className="font-mono text-[11px] text-slate-400">v4.2.0-STABLE • Powered by Google Gemini AI</p>
        </div>
      </footer>

    </div>
  );
}
