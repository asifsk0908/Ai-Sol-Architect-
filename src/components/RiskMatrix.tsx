import React from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Lock, 
  Server, 
  DollarSign, 
  Cpu, 
  ShieldCheck
} from 'lucide-react';
import { RiskItem } from '../types';

interface RiskMatrixProps {
  riskAnalysis: RiskItem[];
}

export const RiskMatrix: React.FC<RiskMatrixProps> = ({ riskAnalysis }) => {
  
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Low': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Technical': return <Cpu className="w-4 h-4 text-blue-500" />;
      case 'Operational': return <Server className="w-4 h-4 text-purple-500" />;
      case 'Security': return <Lock className="w-4 h-4 text-red-500" />;
      case 'Vendor Lock-in': return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'Cost Spikes': return <DollarSign className="w-4 h-4 text-emerald-500" />;
      default: return <ShieldAlert className="w-4 h-4 text-indigo-500" />;
    }
  };

  return (
    <div id="risk-matrix-container" className="space-y-6">
      
      {/* Intro Header */}
      <div className="bg-slate-900 border-l-8 border-indigo-600 rounded-xl p-6 text-white shadow-xs flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">Risk Governance & Hardening</span>
          <h3 className="text-xl font-bold text-white tracking-tight">Technical & Operational Risk Matrix</h3>
          <p className="text-xs text-slate-300 mt-1">
            Proactive identification of architectural bottlenecks, security vulnerabilities, vendor dependencies, and mitigation strategies.
          </p>
        </div>
      </div>

      {/* Risk Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {riskAnalysis.map((risk, idx) => (
          <div
            key={risk.id || idx}
            id={`risk-card-${idx}`}
            className="bg-white border border-slate-200 border-l-4 border-indigo-600 rounded-xl p-5 shadow-xs transition flex flex-col justify-between"
          >
            <div>
              {/* Category & Badges */}
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded">
                  {getCategoryIcon(risk.category)}
                  <span className="uppercase tracking-wider">{risk.category}</span>
                </span>

                <div className="flex items-center space-x-2">
                  <span className="text-[10px] text-slate-500 font-mono">
                    Prob: <strong>{risk.probability}</strong>
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${getSeverityBadge(risk.severity)}`}>
                    {risk.severity} Severity
                  </span>
                </div>
              </div>

              {/* Risk Description */}
              <h4 className="text-sm font-bold text-slate-900 leading-snug">
                {risk.riskDescription}
              </h4>
            </div>

            {/* Mitigation Strategy */}
            <div className="mt-4 border border-emerald-200 border-l-2 border-emerald-600 bg-emerald-50/70 rounded-lg p-3 text-xs">
              <span className="font-bold text-emerald-900 uppercase tracking-widest text-[10px] block mb-1 flex items-center">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Mitigation Strategy
              </span>
              <p className="text-slate-800 leading-relaxed font-normal">
                {risk.mitigationStrategy}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
