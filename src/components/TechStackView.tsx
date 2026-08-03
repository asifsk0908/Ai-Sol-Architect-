import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Layers, 
  Code, 
  Server, 
  Database, 
  Lock, 
  Cloud, 
  Gauge, 
  Activity,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { TechStackItem } from '../types';

interface TechStackViewProps {
  techStack: TechStackItem[];
  keyDecisions: string[];
}

export const TechStackView: React.FC<TechStackViewProps> = ({
  techStack,
  keyDecisions
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories: string[] = ['All', ...Array.from(new Set<string>(techStack.map(t => String(t.category))))];

  const filteredItems = selectedCategory === 'All'
    ? techStack
    : techStack.filter(t => t.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Frontend': return <Code className="w-4 h-4 text-sky-500" />;
      case 'Backend': return <Server className="w-4 h-4 text-indigo-500" />;
      case 'Database': return <Database className="w-4 h-4 text-emerald-500" />;
      case 'Auth & Security': return <Lock className="w-4 h-4 text-amber-500" />;
      case 'Cloud & Hosting': return <Cloud className="w-4 h-4 text-blue-500" />;
      case 'Monitoring & Logs': return <Activity className="w-4 h-4 text-purple-500" />;
      default: return <Layers className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div id="tech-stack-view-container" className="space-y-6">
      
      {/* Key Architectural Decisions Banner */}
      {keyDecisions && keyDecisions.length > 0 && (
        <div className="bg-white border border-slate-200 border-l-4 border-indigo-600 rounded-xl p-5 shadow-xs">
          <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs uppercase tracking-widest mb-3">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Pillar Architectural Decisions</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {keyDecisions.map((decision, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 flex items-start space-x-2">
                <span className="font-bold text-indigo-600 font-mono text-xs">#{idx + 1}</span>
                <span className="leading-relaxed font-medium">{decision}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`tech-cat-filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            onClick={() => setSelectedCategory(cat)}
            className={`text-xs px-3 py-1.5 rounded-lg font-medium border transition whitespace-nowrap flex items-center space-x-1.5 ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white border-indigo-600 font-bold shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* Tech Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredItems.map((item, idx) => (
          <div
            key={idx}
            id={`tech-item-card-${String(item.name || 'item').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            className="bg-white border border-slate-200 border-l-4 border-indigo-600 rounded-xl p-5 shadow-xs transition flex flex-col justify-between"
          >
            <div>
              {/* Category & Version Badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded">
                  {getCategoryIcon(item.category)}
                  <span className="uppercase tracking-wider">{item.category}</span>
                </span>
                <span className="text-[10px] font-mono text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded font-bold">
                  v{item.version || 'Latest'}
                </span>
              </div>

              {/* Technology Name */}
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                {item.name}
              </h3>

              {/* Why Selected */}
              <div className="mt-3 bg-emerald-50/70 border border-emerald-200 border-l-2 border-emerald-600 rounded-lg p-3 text-xs">
                <span className="font-bold text-emerald-900 uppercase tracking-widest text-[10px] block mb-1 flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  Why This Technology?
                </span>
                <p className="text-slate-800 leading-relaxed font-normal">
                  {item.whySelected}
                </p>
              </div>

              {/* Why Not Alternatives */}
              <div className="mt-3 bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs">
                <span className="font-bold text-slate-600 uppercase tracking-widest text-[10px] block mb-1 flex items-center">
                  <HelpCircle className="w-3.5 h-3.5 mr-1 text-slate-400" />
                  Why Not Alternatives?
                </span>
                <p className="text-slate-600 leading-relaxed font-normal">
                  {item.whyNotAlternatives}
                </p>
              </div>
            </div>

            {/* Pros & Cons list */}
            <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest block mb-1">Key Advantages</span>
                <ul className="space-y-1">
                  {item.pros?.map((pro, pIdx) => (
                    <li key={pIdx} className="text-slate-700 flex items-start text-[11px]">
                      <span className="text-emerald-600 font-bold mr-1">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest block mb-1">Trade-offs & Risks</span>
                <ul className="space-y-1">
                  {item.cons?.map((con, cIdx) => (
                    <li key={cIdx} className="text-slate-600 flex items-start text-[11px]">
                      <span className="text-amber-600 font-bold mr-1">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
