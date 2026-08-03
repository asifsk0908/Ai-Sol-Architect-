import React, { useState } from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  UserCheck, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  Flag,
  ListTodo,
  Rocket
} from 'lucide-react';
import { SprintPlanItem } from '../types';

interface SprintPlanViewProps {
  sprintPlan: SprintPlanItem[];
  totalWeeks: number;
}

export const SprintPlanView: React.FC<SprintPlanViewProps> = ({
  sprintPlan,
  totalWeeks
}) => {
  const [expandedSprint, setExpandedSprint] = useState<number | null>(1);

  const toggleSprint = (sprintNum: number) => {
    setExpandedSprint(expandedSprint === sprintNum ? null : sprintNum);
  };

  const getComplexityBadge = (complexity: string) => {
    switch (complexity) {
      case 'Easy': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Medium': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Hard': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div id="sprint-plan-container" className="space-y-6">
      
      {/* Timeline Summary Header */}
      <div className="bg-slate-900 border-l-8 border-indigo-600 rounded-xl p-6 text-white shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded bg-indigo-600 flex items-center justify-center text-white">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Agile Project Roadmap</span>
            <h3 className="text-xl font-bold text-white">Estimated Execution Timeline</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Structured sprint roadmap for technical execution, verification, and launch.
            </p>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 px-5 py-3 rounded-lg text-center">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Total Duration</span>
          <span className="text-xl font-black text-indigo-400">{totalWeeks} Weeks</span>
          <span className="text-[10px] text-slate-400 block font-mono">{sprintPlan.length} Agile Sprints</span>
        </div>
      </div>

      {/* Sprints Vertical Timeline */}
      <div className="space-y-4">
        {sprintPlan.map((sprint) => {
          const isExpanded = expandedSprint === sprint.sprintNumber;

          return (
            <div
              key={sprint.sprintNumber}
              id={`sprint-card-${sprint.sprintNumber}`}
              className="bg-white border border-slate-200 border-l-4 border-indigo-600 rounded-xl shadow-xs overflow-hidden transition"
            >
              {/* Sprint Header Toggle Bar */}
              <button
                type="button"
                id={`btn-toggle-sprint-${sprint.sprintNumber}`}
                onClick={() => toggleSprint(sprint.sprintNumber)}
                className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-slate-50 transition text-left"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-8 h-8 rounded bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                    S{sprint.sprintNumber}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-bold text-slate-900">{sprint.phaseName}</h4>
                      <span className="text-[10px] text-slate-500 font-mono bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                        {sprint.durationWeeks} Weeks
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {sprint.goals?.join(' • ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="text-xs text-slate-400 font-mono hidden md:inline">
                    {sprint.tasks?.length || 0} Tasks
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="p-5 border-t border-slate-100 bg-slate-50/50 space-y-5">
                  
                  {/* Goals */}
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 flex items-center">
                      <Flag className="w-3.5 h-3.5 mr-1 text-indigo-600" /> Sprint Milestone Goals
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {sprint.goals?.map((goal, gIdx) => (
                        <li key={gIdx} className="bg-white border border-slate-200 p-2.5 rounded-lg text-xs text-slate-800 flex items-start font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0 mt-0.5" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tasks breakdown */}
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 flex items-center">
                      <ListTodo className="w-3.5 h-3.5 mr-1 text-blue-600" /> Implementation Task Breakdown
                    </span>
                    <div className="space-y-2">
                      {sprint.tasks?.map((task, tIdx) => (
                        <div key={tIdx} className="bg-white border border-slate-200 p-3 rounded-lg text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                            <span className="font-bold text-slate-900">{task.taskName}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded flex items-center">
                              <UserCheck className="w-3 h-3 mr-1 text-slate-400" />
                              {task.ownerRole}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getComplexityBadge(task.complexity)}`}>
                              {task.complexity}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables Checklist */}
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 flex items-center">
                      <Rocket className="w-3.5 h-3.5 mr-1 text-purple-600" /> Key Deliverables & Artifacts
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {sprint.deliverables?.map((del, dIdx) => (
                        <span key={dIdx} className="bg-indigo-50 text-indigo-900 border border-indigo-200 text-xs px-3 py-1 rounded-md font-bold">
                          📦 {del}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
