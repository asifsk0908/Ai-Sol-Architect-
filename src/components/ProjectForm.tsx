import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  Users, 
  DollarSign, 
  Calendar, 
  ShieldAlert, 
  Cpu, 
  CheckSquare, 
  ArrowRight,
  RefreshCw,
  HelpCircle,
  Wand2
} from 'lucide-react';
import { ProjectRequirements } from '../types';
import { ARCHITECTURE_PRESETS } from '../data/presets';

interface ProjectFormProps {
  onSubmit: (requirements: ProjectRequirements) => void;
  isLoading: boolean;
  initialRequirements?: Partial<ProjectRequirements>;
}

const DOMAINS = [
  'E-Commerce', 'FinTech', 'Healthcare', 'SaaS', 'EdTech', 'Gaming', 'Social/Media', 'IoT & Hardware', 'AI & Machine Learning', 'Enterprise IT'
];

const SCALE_TIERS = [
  '< 1,000 DAU (MVP / Prototype)',
  '1,000 - 50,000 DAU (Early Stage)',
  '50k - 500k DAU (Growth Scale)',
  '1M+ Global DAU (Hyper-scale)'
];

const TEAM_SIZES = [
  'Solo Developer (1)',
  'Small Team (2-5)',
  'Growing Team (6-15)',
  'Enterprise Division (20+)'
];

const TEAM_EXPERIENCE = [
  'Mostly Junior / Students',
  'Mixed Junior & Senior',
  'Senior Engineers',
  'Polyglot Architects'
];

const BUDGET_TIERS = [
  'Bootstrapped ($0 - $50/mo)',
  'Startup Seed ($100 - $500/mo)',
  'Growth Scale ($1k - $5k/mo)',
  'Enterprise ($10k+/mo)'
];

const DEADLINES = [
  '1 Month Hackathon / MVP',
  '3 Months Release',
  '6 Months Production',
  '1 Year Enterprise Roadmap'
];

const COMPLIANCE_OPTIONS = [
  'GDPR (Europe)', 'HIPAA (Healthcare)', 'PCI-DSS (Payments)', 'SOC2 (Enterprise SaaS)', 'ISO27001 (Security)', 'None'
];

const FEATURE_OPTIONS = [
  'User Authentication & Roles',
  'Payment Processing',
  'Real-time Messaging / WebSockets',
  'AI/LLM Generation',
  'File / Media Streaming',
  'Analytics Dashboard',
  'Multi-tenancy (SaaS)',
  'Offline Support & Sync',
  'Search & Indexing'
];

export const ProjectForm: React.FC<ProjectFormProps> = ({
  onSubmit,
  isLoading,
  initialRequirements
}) => {
  const [formData, setFormData] = useState<ProjectRequirements>({
    id: initialRequirements?.id || `req_${Date.now()}`,
    title: initialRequirements?.title || '',
    description: initialRequirements?.description || '',
    domain: initialRequirements?.domain || 'SaaS',
    targetAudience: initialRequirements?.targetAudience || 'B2B Professionals',
    expectedUsers: initialRequirements?.expectedUsers || '1,000 - 50,000 DAU (Early Stage)',
    teamSize: initialRequirements?.teamSize || 'Small Team (2-5)',
    teamExperience: initialRequirements?.teamExperience || 'Mixed Junior & Senior',
    budget: initialRequirements?.budget || 'Startup Seed ($100 - $500/mo)',
    deadline: initialRequirements?.deadline || '3 Months Release',
    compliance: initialRequirements?.compliance || ['GDPR'],
    requiredFeatures: initialRequirements?.requiredFeatures || ['User Authentication & Roles', 'Analytics Dashboard'],
    preferredTech: initialRequirements?.preferredTech || '',
    performanceGoals: initialRequirements?.performanceGoals || 'Sub-200ms latency, high reliability'
  });

  const handleToggleCompliance = (item: string) => {
    setFormData(prev => {
      const exists = prev.compliance.includes(item);
      if (item === 'None') return { ...prev, compliance: ['None'] };
      const filtered = prev.compliance.filter(c => c !== 'None');
      return {
        ...prev,
        compliance: exists ? filtered.filter(c => c !== item) : [...filtered, item]
      };
    });
  };

  const handleToggleFeature = (feature: string) => {
    setFormData(prev => {
      const exists = prev.requiredFeatures.includes(feature);
      return {
        ...prev,
        requiredFeatures: exists 
          ? prev.requiredFeatures.filter(f => f !== feature) 
          : [...prev.requiredFeatures, feature]
      };
    });
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = ARCHITECTURE_PRESETS.find(p => p.id === presetId);
    if (preset && preset.requirements) {
      setFormData(prev => ({
        ...prev,
        ...preset.requirements,
        id: `req_${Date.now()}`
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      return;
    }
    onSubmit(formData);
  };

  return (
    <div id="project-requirements-form-container" className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      
      {/* Form Hero Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 font-bold px-3 py-1 rounded text-xs mb-3 border border-indigo-200">
          <Wand2 className="w-3.5 h-3.5" />
          <span className="uppercase tracking-widest text-[10px]">AI Architect Engine</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
          Design Your Enterprise Architecture
        </h1>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl mx-auto font-normal">
          Specify your project scope, scale, team, and requirements. Gemini AI will analyze trade-offs to engineer a custom technology stack, blueprint, sprint plan, and cost model.
        </p>

        {/* Quick Sample Presets Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mr-1 flex items-center">
            <Layers className="w-3.5 h-3.5 mr-1 text-slate-400" />
            Quick Presets:
          </span>
          {ARCHITECTURE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              id={`preset-btn-${preset.id}`}
              onClick={() => handleApplyPreset(preset.id)}
              className="text-xs bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 px-3 py-1.5 rounded-md border border-slate-200 hover:border-indigo-300 shadow-xs font-medium transition"
            >
              ⚡ {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Form Box */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8 space-y-8">
        
        {/* Section 1: Project Identity */}
        <div className="border-l-4 border-indigo-600 pl-4 py-1">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-5">
            <div className="w-6 h-6 rounded bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
              1
            </div>
            <h2 className="text-base font-bold text-slate-900">Project Identity & Core Vision</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="input-project-title" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                Project Name <span className="text-red-500">*</span>
              </label>
              <input
                id="input-project-title"
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. HealthPulse AI, RetailCloud Gateway, MetricMaster SaaS"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 focus:border-indigo-600 text-slate-900 text-xs placeholder-slate-400 font-medium"
              />
            </div>

            <div>
              <label htmlFor="input-project-description" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                Project Description & Functionality <span className="text-red-500">*</span>
              </label>
              <textarea
                id="input-project-description"
                required
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe what your system builds, key workflows, user interaction, data processing pipelines, and core business goals..."
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 focus:border-indigo-600 text-slate-900 text-xs placeholder-slate-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="select-domain" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                  Industry Domain
                </label>
                <select
                  id="select-domain"
                  value={formData.domain}
                  onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-slate-900 text-xs font-medium"
                >
                  {DOMAINS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="input-target-audience" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                  Target Audience
                </label>
                <input
                  id="input-target-audience"
                  type="text"
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  placeholder="e.g. Enterprise DevOps teams, Mobile B2C consumers"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-slate-900 text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Scale, Team & Resources */}
        <div className="border-l-4 border-blue-600 pl-4 py-1">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-5">
            <div className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              2
            </div>
            <h2 className="text-base font-bold text-slate-900">Scale, Team Capabilities & Constraints</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="select-expected-users" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 flex items-center justify-between">
                <span>Expected User Traffic / Scale</span>
                <Users className="w-3.5 h-3.5 text-slate-400" />
              </label>
              <select
                id="select-expected-users"
                value={formData.expectedUsers}
                onChange={(e) => setFormData({ ...formData, expectedUsers: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-slate-900 text-xs font-medium"
              >
                {SCALE_TIERS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="select-budget" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 flex items-center justify-between">
                <span>Infrastructure Monthly Budget</span>
                <DollarSign className="w-3.5 h-3.5 text-slate-400" />
              </label>
              <select
                id="select-budget"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-slate-900 text-xs font-medium"
              >
                {BUDGET_TIERS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="select-team-size" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                Engineering Team Size
              </label>
              <select
                id="select-team-size"
                value={formData.teamSize}
                onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-slate-900 text-xs"
              >
                {TEAM_SIZES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="select-team-experience" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                Team Seniority / Experience
              </label>
              <select
                id="select-team-experience"
                value={formData.teamExperience}
                onChange={(e) => setFormData({ ...formData, teamExperience: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-slate-900 text-xs"
              >
                {TEAM_EXPERIENCE.map((e) => (
                  <option key={e} value={e}>{e}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="select-deadline" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 flex items-center justify-between">
                <span>Target Launch Deadline</span>
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
              </label>
              <select
                id="select-deadline"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-slate-900 text-xs"
              >
                {DEADLINES.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="input-performance-goals" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                Performance / SLA Goals
              </label>
              <input
                id="input-performance-goals"
                type="text"
                value={formData.performanceGoals}
                onChange={(e) => setFormData({ ...formData, performanceGoals: e.target.value })}
                placeholder="e.g. Latency <100ms, 99.9% SLA, ACID transaction safety"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-slate-900 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Required Features & Compliance */}
        <div className="border-l-4 border-emerald-600 pl-4 py-1">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-5">
            <div className="w-6 h-6 rounded bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
              3
            </div>
            <h2 className="text-base font-bold text-slate-900">Functional Features & Compliance Matrix</h2>
          </div>

          {/* Features Selection Chips */}
          <div className="mb-5">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
              Select Required Core Capabilities
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {FEATURE_OPTIONS.map((feature) => {
                const isSelected = formData.requiredFeatures.includes(feature);
                return (
                  <button
                    key={feature}
                    type="button"
                    id={`feature-chip-${feature.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    onClick={() => handleToggleFeature(feature)}
                    className={`flex items-center space-x-2 text-xs p-2.5 rounded-lg border text-left transition font-medium ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <CheckSquare className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <span className="line-clamp-1">{feature}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compliance Constraints */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center">
              <ShieldAlert className="w-3.5 h-3.5 mr-1 text-slate-500" />
              Regulatory Compliance Constraints
            </label>
            <div className="flex flex-wrap gap-2">
              {COMPLIANCE_OPTIONS.map((option) => {
                const isChecked = formData.compliance.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    id={`compliance-chip-${option.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    onClick={() => handleToggleCompliance(option)}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition ${
                      isChecked
                        ? 'bg-amber-500/10 border-amber-500 text-amber-900 font-semibold'
                        : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {isChecked ? '✓ ' : ''}{option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section 4: Tech Preferences (Optional) */}
        <div className="border-l-4 border-purple-600 pl-4 py-1">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-3">
            <div className="w-6 h-6 rounded bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
              4
            </div>
            <h2 className="text-base font-bold text-slate-900">Tech Stack Preferences (Optional)</h2>
          </div>

          <div>
            <label htmlFor="input-preferred-tech" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
              Existing Preferences or Restrictions
            </label>
            <input
              id="input-preferred-tech"
              type="text"
              value={formData.preferredTech}
              onChange={(e) => setFormData({ ...formData, preferredTech: e.target.value })}
              placeholder="e.g. Prefer Python FastAPI, React, PostgreSQL, GCP Cloud Run, or AWS Lambda"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-slate-900 text-xs"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              The AI architect will factor in your preferences and highlight trade-offs if an alternative tech is superior for your scale.
            </p>
          </div>
        </div>

        {/* Submit Action Bar */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-mono text-slate-400">
            Powered by Gemini AI Solution Architect Engine
          </p>

          <button
            id="btn-generate-architecture"
            type="submit"
            disabled={isLoading || !formData.title.trim() || !formData.description.trim()}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-lg shadow-xs transition transform active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed text-xs"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Architecting Solution...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Architecture Blueprint</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};
