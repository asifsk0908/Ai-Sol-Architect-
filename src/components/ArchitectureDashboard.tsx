import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  Layers, 
  Network, 
  Code2, 
  Scale, 
  Calendar, 
  DollarSign, 
  ShieldAlert, 
  FolderGit2, 
  MessageSquare, 
  FileText, 
  Edit3,
  Award,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { ArchitectureReport } from '../types';
import { ArchitectureCanvas } from './ArchitectureCanvas';
import { TechStackView } from './TechStackView';
import { TechComparison } from './TechComparison';
import { SprintPlanView } from './SprintPlanView';
import { CostEstimator } from './CostEstimator';
import { RiskMatrix } from './RiskMatrix';
import { CodeExporter } from './CodeExporter';

interface ArchitectureDashboardProps {
  report: ArchitectureReport;
  onEditRequirements: () => void;
  onOpenChat: () => void;
  onOpenPdfReport: () => void;
}

type TabType = 'overview' | 'blueprint' | 'techstack' | 'tradeoffs' | 'sprint' | 'cost' | 'risks' | 'code';

export const ArchitectureDashboard: React.FC<ArchitectureDashboardProps> = ({
  report,
  onEditRequirements,
  onOpenChat,
  onOpenPdfReport
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const req = report.requirements;

  return (
    <div id="architecture-dashboard-root" className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      
      {/* Top Banner Header */}
      <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 shadow-xs border-l-8 border-indigo-600 relative overflow-hidden">
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-indigo-600 text-white text-[11px] font-bold px-2.5 py-1 rounded shadow-xs uppercase tracking-wider flex items-center space-x-1">
                <Award className="w-3.5 h-3.5 mr-1" />
                <span>Pattern: {report.recommendedPattern}</span>
              </span>
              <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded border border-slate-700 font-medium">
                {req.domain}
              </span>
              <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded border border-slate-700 font-mono">
                {req.expectedUsers}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {req.title}
            </h1>

            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              {req.description}
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              id="btn-open-architect-chat-drawer"
              type="button"
              onClick={onOpenChat}
              className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-xs transition"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Consult AI Architect</span>
            </button>

            <button
              id="btn-open-pdf-report-modal"
              type="button"
              onClick={onOpenPdfReport}
              className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium px-3.5 py-2.5 rounded-lg border border-slate-700 transition"
            >
              <FileText className="w-4 h-4 text-slate-400" />
              <span>Export PDF</span>
            </button>

            <button
              id="btn-edit-requirements"
              type="button"
              onClick={onEditRequirements}
              className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium px-3.5 py-2.5 rounded-lg border border-slate-700 transition"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Inputs</span>
            </button>
          </div>
        </div>

      </div>

      {/* Navigation Tabs Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-1.5 shadow-xs flex items-center space-x-1 overflow-x-auto">
        {[
          { id: 'overview', label: 'Executive Summary', icon: Compass },
          { id: 'blueprint', label: 'System Blueprint Canvas', icon: Network },
          { id: 'techstack', label: 'Tech Stack & Rationale', icon: Code2 },
          { id: 'tradeoffs', label: 'Pattern Comparisons', icon: Scale },
          { id: 'sprint', label: 'Sprint Roadmap', icon: Calendar },
          { id: 'cost', label: 'Cost Estimator', icon: DollarSign },
          { id: 'risks', label: 'Risk Analysis', icon: ShieldAlert },
          { id: 'code', label: 'Code Repository Exporter', icon: FolderGit2 }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-btn-${tab.id}`}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center space-x-2 text-xs px-3.5 py-2 rounded-lg transition whitespace-nowrap font-medium ${
                isActive
                  ? 'bg-indigo-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel Views */}
      <div className="transition-all duration-200">
        
        {/* Tab 1: Executive Summary */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6 border-l-4 border-indigo-600">
              
              <div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block mb-1">Architectural Strategy</span>
                <h2 className="text-xl font-bold text-slate-900">Executive Architecture Vision</h2>
                <p className="mt-3 text-slate-700 leading-relaxed text-xs whitespace-pre-wrap font-normal">
                  {report.executiveSummary}
                </p>
              </div>

              {/* Key Decisions Grid */}
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center">
                  <Sparkles className="w-3.5 h-3.5 mr-1.5 text-indigo-600" />
                  Key Architectural Decisions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {report.keyArchitecturalDecisions?.map((dec, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 p-3.5 rounded-lg text-xs text-slate-800 flex items-start space-x-3 border-l-2 border-indigo-600">
                      <div className="w-5 h-5 rounded bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <span className="leading-relaxed font-medium">{dec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Specifications Summary */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Budget Tier</span>
                  <span className="font-bold text-slate-900">{req.budget}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Team Size</span>
                  <span className="font-bold text-slate-900">{req.teamSize}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Target Deadline</span>
                  <span className="font-bold text-slate-900">{req.deadline}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Sprint Duration</span>
                  <span className="font-bold text-indigo-600">{report.totalEstimatedWeeks} Weeks</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: System Blueprint Canvas */}
        {activeTab === 'blueprint' && (
          <ArchitectureCanvas
            nodes={report.diagramNodes || []}
            edges={report.diagramEdges || []}
            recommendedPattern={report.recommendedPattern}
          />
        )}

        {/* Tab 3: Tech Stack & Justifications */}
        {activeTab === 'techstack' && (
          <TechStackView
            techStack={report.techStack || []}
            keyDecisions={report.keyArchitecturalDecisions || []}
          />
        )}

        {/* Tab 4: Pattern Trade-offs */}
        {activeTab === 'tradeoffs' && (
          <TechComparison
            comparisons={report.tradeOffComparisons || []}
            recommendedPattern={report.recommendedPattern}
          />
        )}

        {/* Tab 5: Sprint Roadmap */}
        {activeTab === 'sprint' && (
          <SprintPlanView
            sprintPlan={report.sprintPlan || []}
            totalWeeks={report.totalEstimatedWeeks || 8}
          />
        )}

        {/* Tab 6: Cost Estimator */}
        {activeTab === 'cost' && (
          <CostEstimator
            costEstimations={report.costEstimations || []}
            budgetTier={req.budget}
          />
        )}

        {/* Tab 7: Risk Analysis */}
        {activeTab === 'risks' && (
          <RiskMatrix
            riskAnalysis={report.riskAnalysis || []}
          />
        )}

        {/* Tab 8: Code Repository Exporter */}
        {activeTab === 'code' && (
          <CodeExporter
            files={report.generatedCodeFiles || []}
            projectTitle={req.title}
          />
        )}

      </div>

    </div>
  );
};
