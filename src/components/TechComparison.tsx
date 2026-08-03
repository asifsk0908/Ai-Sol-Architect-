import React from 'react';
import { 
  CheckCircle2, 
  HelpCircle, 
  Layers, 
  Gauge, 
  DollarSign, 
  Zap, 
  Clock, 
  ShieldAlert, 
  Sparkles,
  Award
} from 'lucide-react';
import { ArchitectureComparison } from '../types';

interface TechComparisonProps {
  comparisons: ArchitectureComparison[];
  recommendedPattern: string;
}

export const TechComparison: React.FC<TechComparisonProps> = ({
  comparisons,
  recommendedPattern
}) => {
  const getBadgeColor = (val: string, type: 'cost' | 'speed' | 'scale' | 'latency') => {
    if (type === 'cost') {
      if (val.includes('Low')) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      if (val.includes('Medium')) return 'bg-blue-100 text-blue-800 border-blue-200';
      return 'bg-amber-100 text-amber-800 border-amber-200';
    }
    if (type === 'speed') {
      if (val.includes('Fast')) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      if (val.includes('Moderate')) return 'bg-blue-100 text-blue-800 border-blue-200';
      return 'bg-purple-100 text-purple-800 border-purple-200';
    }
    return 'bg-slate-100 text-slate-800 border-slate-200';
  };

  return (
    <div id="architecture-comparison-container" className="space-y-6">
      
      {/* Intro Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">Pattern Trade-Off Evaluation</span>
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Side-by-Side Architecture Pattern Comparison</h3>
          <p className="text-xs text-slate-600 mt-1">
            Analyzing operational trade-offs between the recommended approach and competing architectural models.
          </p>
        </div>
      </div>

      {/* Comparison Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {comparisons.map((pattern, idx) => {
          const isRec = pattern.isRecommended || pattern.patternName.toLowerCase().includes(recommendedPattern.toLowerCase());

          return (
            <div
              key={idx}
              id={`comparison-card-${idx}`}
              className={`rounded-2xl p-5 border transition flex flex-col justify-between relative ${
                isRec
                  ? 'bg-gradient-to-b from-indigo-950 to-slate-900 text-white border-indigo-500 shadow-xl ring-2 ring-indigo-500/50'
                  : 'bg-white text-slate-900 border-slate-200 shadow-sm hover:border-slate-300'
              }`}
            >
              {/* Recommended Badge */}
              {isRec && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-indigo-500 text-white font-bold text-[11px] px-3 py-1 rounded-full shadow-md uppercase tracking-wider flex items-center space-x-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>AI Recommended Choice</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2 pt-1">
                  <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border uppercase ${
                    isRec ? 'bg-indigo-900/60 border-indigo-700 text-indigo-300' : 'bg-slate-100 border-slate-200 text-slate-600'
                  }`}>
                    Option #{idx + 1}
                  </span>
                </div>

                <h4 className={`text-lg font-bold tracking-tight ${isRec ? 'text-white' : 'text-slate-900'}`}>
                  {pattern.patternName}
                </h4>

                <p className={`text-xs mt-2 leading-relaxed ${isRec ? 'text-slate-300' : 'text-slate-600'}`}>
                  {pattern.summary}
                </p>

                {/* Metric Indicators */}
                <div className="mt-5 space-y-2.5 text-xs">
                  
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/20">
                    <span className={`flex items-center ${isRec ? 'text-slate-400' : 'text-slate-500'}`}>
                      <Zap className="w-3.5 h-3.5 mr-1 text-amber-400" /> Latency Profile
                    </span>
                    <span className="font-bold">{pattern.latency}</span>
                  </div>

                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/20">
                    <span className={`flex items-center ${isRec ? 'text-slate-400' : 'text-slate-500'}`}>
                      <Clock className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Dev Velocity
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${getBadgeColor(pattern.developmentSpeed, 'speed')}`}>
                      {pattern.developmentSpeed}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/20">
                    <span className={`flex items-center ${isRec ? 'text-slate-400' : 'text-slate-500'}`}>
                      <Gauge className="w-3.5 h-3.5 mr-1 text-sky-400" /> Scale Ceiling
                    </span>
                    <span className="font-bold">{pattern.scalabilityCeiling}</span>
                  </div>

                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/20">
                    <span className={`flex items-center ${isRec ? 'text-slate-400' : 'text-slate-500'}`}>
                      <DollarSign className="w-3.5 h-3.5 mr-1 text-green-400" /> Monthly Ops Cost
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${getBadgeColor(pattern.operationalCost, 'cost')}`}>
                      {pattern.operationalCost}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`flex items-center ${isRec ? 'text-slate-400' : 'text-slate-500'}`}>
                      <ShieldAlert className="w-3.5 h-3.5 mr-1 text-purple-400" /> Complexity
                    </span>
                    <span className="font-bold">{pattern.maintenanceComplexity}</span>
                  </div>

                </div>
              </div>

              {/* Best Suited For */}
              <div className={`mt-5 p-3 rounded-xl border text-xs ${
                isRec ? 'bg-indigo-900/40 border-indigo-700/60 text-indigo-200' : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}>
                <span className="font-bold uppercase tracking-wider text-[10px] block mb-1">Optimal Fit Case</span>
                <span>{pattern.bestSuitedFor}</span>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
