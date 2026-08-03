import React from 'react';
import { 
  Compass, 
  History, 
  PlusCircle, 
  Sparkles, 
  User, 
  Layers,
  CheckCircle2
} from 'lucide-react';
import { UserProfile } from '../types';
import { ARCHITECTURE_PRESETS } from '../data/presets';

interface NavbarProps {
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  onOpenHistory: () => void;
  onNewProject: () => void;
  onSelectPreset: (presetId: string) => void;
  activeReportCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  userProfile,
  setUserProfile,
  onOpenHistory,
  onNewProject,
  onSelectPreset,
  activeReportCount
}) => {
  return (
    <header id="main-navbar" className="bg-white border-b border-slate-200 text-slate-800 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={onNewProject} id="navbar-brand">
            <div className="w-8 h-8 bg-indigo-600 rounded-sm flex items-center justify-center shadow-xs">
              <div className="w-4 h-4 border-2 border-white transform rotate-45" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">
                  ARCHITECT<span className="text-indigo-600 underline underline-offset-4 decoration-2">.AI</span>
                </span>
                <span className="bg-indigo-50 text-indigo-700 text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase border border-indigo-200">
                  v4.2-STABLE
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Intelligent Enterprise System Recommendation Engine</p>
            </div>
          </div>

          {/* Quick Actions & Role Dropdown */}
          <div className="flex items-center space-x-3">
            
            {/* Quick Presets Dropdown */}
            <div className="relative group hidden md:block">
              <button 
                id="btn-presets-dropdown"
                className="flex items-center space-x-2 text-xs bg-slate-50 hover:bg-slate-100 text-slate-700 px-3.5 py-2 rounded-lg border border-slate-200 transition font-medium"
              >
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                <span>Industry Presets</span>
              </button>

              <div className="absolute right-0 mt-1 w-72 bg-white border border-slate-200 rounded-xl shadow-xl p-2 hidden group-hover:block z-50">
                <p className="text-[10px] font-bold text-slate-400 px-2.5 py-1 uppercase tracking-wider">Load Architecture Template</p>
                <div className="space-y-1 mt-1">
                  {ARCHITECTURE_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      id={`preset-item-${p.id}`}
                      onClick={() => onSelectPreset(p.id)}
                      className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-indigo-50 border-l-2 border-transparent hover:border-indigo-600 transition text-xs flex flex-col group/item"
                    >
                      <span className="font-bold text-slate-800 group-hover/item:text-indigo-600 flex items-center justify-between">
                        {p.name}
                        <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded font-mono">{p.domain}</span>
                      </span>
                      <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{p.subtitle}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Role & Persona Switcher */}
            <div className="relative group">
              <button 
                id="btn-role-switcher"
                className="flex items-center space-x-2 text-xs bg-slate-50 hover:bg-slate-100 text-slate-700 px-3.5 py-2 rounded-lg border border-slate-200 transition font-medium"
              >
                <User className="w-3.5 h-3.5 text-indigo-600" />
                <span className="font-semibold hidden sm:inline">{userProfile.role}</span>
              </button>

              <div className="absolute right-0 mt-1 w-64 bg-white border border-slate-200 rounded-xl shadow-xl p-2 hidden group-hover:block z-50">
                <p className="text-[10px] font-bold text-slate-400 px-2.5 py-1 uppercase tracking-wider">Select Architect Role</p>
                <div className="space-y-1 mt-1">
                  {[
                    'Enterprise Architect',
                    'Solution Architect',
                    'Tech Lead',
                    'Senior Fullstack Engineer',
                    'Student / Startup Founder'
                  ].map((roleOption) => (
                    <button
                      key={roleOption}
                      id={`role-option-${roleOption.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      onClick={() => setUserProfile({ ...userProfile, role: roleOption as any })}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition ${
                        userProfile.role === roleOption 
                          ? 'bg-indigo-600 text-white font-bold' 
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{roleOption}</span>
                      {userProfile.role === roleOption && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Saved Reports History */}
            <button
              id="btn-history-drawer"
              onClick={onOpenHistory}
              className="flex items-center space-x-2 text-xs bg-slate-50 hover:bg-slate-100 text-slate-700 px-3.5 py-2 rounded-lg border border-slate-200 transition font-medium relative"
            >
              <History className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline font-semibold">History</span>
              {activeReportCount > 0 && (
                <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                  {activeReportCount}
                </span>
              )}
            </button>

            {/* New Project Architecture Button */}
            <button
              id="btn-new-architecture"
              onClick={onNewProject}
              className="flex items-center space-x-2 text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-lg shadow-xs transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>New Architecture</span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
