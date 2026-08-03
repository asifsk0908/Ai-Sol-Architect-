import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Layers, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  Lightbulb, 
  Server, 
  Database, 
  Cloud
} from 'lucide-react';
import { CostBreakdownItem } from '../types';

interface CostEstimatorProps {
  costEstimations: CostBreakdownItem[];
  budgetTier: string;
}

export const CostEstimator: React.FC<CostEstimatorProps> = ({
  costEstimations,
  budgetTier
}) => {
  const [activeTier, setActiveTier] = useState<'low' | 'mid' | 'enterprise'>('low');

  const getCostValue = (item: CostBreakdownItem) => {
    switch (activeTier) {
      case 'low': return item.lowScaleCost || 0;
      case 'mid': return item.midScaleCost || 0;
      case 'enterprise': return item.enterpriseScaleCost || 0;
    }
  };

  const grandTotal = costEstimations.reduce((sum, item) => sum + getCostValue(item), 0);

  return (
    <div id="cost-estimator-container" className="space-y-6">
      
      {/* Header & Scale Tiers Switcher */}
      <div className="bg-slate-900 border-l-8 border-indigo-600 rounded-xl p-6 text-white shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Cloud Infrastructure Financial Model</span>
          <h3 className="text-xl font-bold text-white mt-0.5">Estimated Monthly Operating Costs</h3>
          <p className="text-xs text-slate-300 mt-1">
            Target User Budget Preference: <strong className="text-indigo-300">{budgetTier}</strong>
          </p>
        </div>

        {/* Scale Switcher Tabs */}
        <div className="bg-slate-800 p-1 rounded-lg border border-slate-700 flex items-center space-x-1">
          <button
            type="button"
            id="cost-tier-btn-low"
            onClick={() => setActiveTier('low')}
            className={`text-xs px-3 py-1.5 rounded font-bold transition ${
              activeTier === 'low'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Low (0 - 10k Users)
          </button>
          <button
            type="button"
            id="cost-tier-btn-mid"
            onClick={() => setActiveTier('mid')}
            className={`text-xs px-3 py-1.5 rounded font-bold transition ${
              activeTier === 'mid'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Mid (10k - 100k Users)
          </button>
          <button
            type="button"
            id="cost-tier-btn-enterprise"
            onClick={() => setActiveTier('enterprise')}
            className={`text-xs px-3 py-1.5 rounded font-bold transition ${
              activeTier === 'enterprise'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Enterprise (100k+ Users)
          </button>
        </div>
      </div>

      {/* Grand Total Summary Card */}
      <div className="bg-white border border-slate-200 border-l-4 border-indigo-600 rounded-xl p-5 shadow-xs flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
              Projected Monthly Grand Total
            </span>
            <span className="text-2xl font-black text-slate-900">
              ${grandTotal.toLocaleString()} <span className="text-xs font-normal text-slate-500">/ month</span>
            </span>
          </div>
        </div>

        <div className="text-right text-xs text-slate-600 hidden sm:block">
          <span>Scale Tier: <strong className="text-slate-900 uppercase font-mono">{activeTier} Scale</strong></span>
          <span className="block text-[11px] text-slate-500">Includes compute, database, cache & networking</span>
        </div>
      </div>

      {/* Itemized Cost Breakdown Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-widest">
              <tr>
                <th className="px-5 py-3">Infrastructure Component</th>
                <th className="px-5 py-3">Recommended Service</th>
                <th className="px-5 py-3 text-right">Low Scale (0-10k)</th>
                <th className="px-5 py-3 text-right">Mid Scale (10k-100k)</th>
                <th className="px-5 py-3 text-right">Enterprise (100k+)</th>
                <th className="px-5 py-3">Estimation Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {costEstimations.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition">
                  <td className="px-5 py-3.5 font-bold text-slate-900">
                    {item.component}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="bg-slate-100 font-mono text-slate-800 px-2 py-0.5 rounded border border-slate-200">
                      {item.serviceName}
                    </span>
                  </td>
                  <td className={`px-5 py-3.5 text-right font-mono ${activeTier === 'low' ? 'font-bold text-indigo-700 bg-indigo-50/50' : ''}`}>
                    ${item.lowScaleCost}/mo
                  </td>
                  <td className={`px-5 py-3.5 text-right font-mono ${activeTier === 'mid' ? 'font-bold text-indigo-700 bg-indigo-50/50' : ''}`}>
                    ${item.midScaleCost}/mo
                  </td>
                  <td className={`px-5 py-3.5 text-right font-mono ${activeTier === 'enterprise' ? 'font-bold text-indigo-700 bg-indigo-50/50' : ''}`}>
                    ${item.enterpriseScaleCost}/mo
                  </td>
                  <td className="px-5 py-3.5 text-slate-500 text-[11px] max-w-xs">
                    {item.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cost Optimization Tips */}
      <div className="bg-white border border-slate-200 border-l-4 border-indigo-600 rounded-xl p-5 text-slate-800 text-xs space-y-2 shadow-xs">
        <div className="flex items-center space-x-2 font-bold text-slate-900 text-xs uppercase tracking-widest">
          <Lightbulb className="w-4 h-4 text-indigo-600" />
          <span>Cost Optimization Strategies</span>
        </div>
        <ul className="list-disc list-inside space-y-1 text-slate-700 leading-relaxed font-normal">
          <li>Leverage scale-to-zero serverless compute (e.g. GCP Cloud Run or AWS Lambda) during off-peak developer hours.</li>
          <li>Set up Redis TTL caching on expensive DB query results to cut read-replica database instance costs by up to 60%.</li>
          <li>Enable Cloudflare / Cloud CDN edge caching for static assets, media, and API responses.</li>
        </ul>
      </div>

    </div>
  );
};
