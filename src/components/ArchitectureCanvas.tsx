import React, { useState } from 'react';
import { 
  Layers, 
  Database, 
  Server, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Cpu, 
  HardDrive, 
  Network, 
  Info, 
  CheckCircle2, 
  Maximize2, 
  RotateCcw,
  ArrowRight,
  Radio
} from 'lucide-react';
import { ArchitectureDiagramNode, ArchitectureDiagramEdge } from '../types';

interface ArchitectureCanvasProps {
  nodes: ArchitectureDiagramNode[];
  edges: ArchitectureDiagramEdge[];
  recommendedPattern: string;
}

const LAYERS = ['All', 'Client', 'API Gateway', 'Services', 'Data Layer', 'Infrastructure'];

export const ArchitectureCanvas: React.FC<ArchitectureCanvasProps> = ({
  nodes,
  edges,
  recommendedPattern
}) => {
  const [selectedLayer, setSelectedLayer] = useState<string>('All');
  const [activeNodeId, setActiveNodeId] = useState<string | null>(nodes[0]?.id || null);

  const activeNode = nodes.find(n => n.id === activeNodeId) || nodes[0];

  const filteredNodes = selectedLayer === 'All' 
    ? nodes 
    : nodes.filter(n => n.layer === selectedLayer);

  // Group nodes by Layer
  const groupedNodes = {
    'Client': filteredNodes.filter(n => n.layer === 'Client'),
    'API Gateway': filteredNodes.filter(n => n.layer === 'API Gateway'),
    'Services': filteredNodes.filter(n => n.layer === 'Services'),
    'Data Layer': filteredNodes.filter(n => n.layer === 'Data Layer'),
    'Infrastructure': filteredNodes.filter(n => n.layer === 'Infrastructure')
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'client': return <Globe className="w-4 h-4 text-sky-400" />;
      case 'gateway': return <Network className="w-4 h-4 text-purple-400" />;
      case 'service': return <Server className="w-4 h-4 text-indigo-400" />;
      case 'database': return <Database className="w-4 h-4 text-emerald-400" />;
      case 'cache': return <Zap className="w-4 h-4 text-amber-400" />;
      case 'queue': return <Radio className="w-4 h-4 text-orange-400" />;
      case 'auth': return <ShieldCheck className="w-4 h-4 text-teal-400" />;
      default: return <Cpu className="w-4 h-4 text-blue-400" />;
    }
  };

  const getNodeBadgeColor = (type: string) => {
    switch (type) {
      case 'client': return 'border-sky-500/30 bg-sky-950/40 text-sky-300';
      case 'gateway': return 'border-purple-500/30 bg-purple-950/40 text-purple-300';
      case 'service': return 'border-indigo-500/30 bg-indigo-950/40 text-indigo-300';
      case 'database': return 'border-emerald-500/30 bg-emerald-950/40 text-emerald-300';
      case 'cache': return 'border-amber-500/30 bg-amber-950/40 text-amber-300';
      case 'queue': return 'border-orange-500/30 bg-orange-950/40 text-orange-300';
      case 'auth': return 'border-teal-500/30 bg-teal-950/40 text-teal-300';
      default: return 'border-slate-700 bg-slate-800 text-slate-300';
    }
  };

  // Find connections for active node
  const incomingEdges = edges.filter(e => e.to === activeNodeId);
  const outgoingEdges = edges.filter(e => e.from === activeNodeId);

  return (
    <div id="architecture-canvas-root" className="space-y-6">
      
      {/* Header Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 text-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">Interactive C4 System Blueprint</span>
            <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] px-2 py-0.5 rounded font-bold">
              {recommendedPattern}
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 mt-0.5">Component Topology & Data Flow</h3>
        </div>

        {/* Filter Layer Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          {LAYERS.map((layer) => (
            <button
              key={layer}
              id={`filter-layer-${layer.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              onClick={() => setSelectedLayer(layer)}
              className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition ${
                selectedLayer === layer
                  ? 'bg-indigo-600 border-indigo-600 text-white font-bold shadow-xs'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>

      {/* Main Visual Canvas & Component Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Architecture Flow Diagram Canvas (2 Columns) */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xs min-h-[500px] flex flex-col justify-between">
          
          <div className="space-y-6">
            {(Object.keys(groupedNodes) as (keyof typeof groupedNodes)[]).map((layerName) => {
              const layerItems = groupedNodes[layerName];
              if (!layerItems || layerItems.length === 0) return null;

              return (
                <div key={layerName} className="relative">
                  {/* Layer Label */}
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="h-px bg-slate-800 flex-1" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 px-2 py-0.5 bg-slate-950 border border-slate-800 rounded font-bold">
                      {layerName} Layer
                    </span>
                    <div className="h-px bg-slate-800 flex-1" />
                  </div>

                  {/* Component Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {layerItems.map((node) => {
                      const isSelected = activeNodeId === node.id;
                      return (
                        <div
                          key={node.id}
                          id={`node-card-${node.id}`}
                          onClick={() => setActiveNodeId(node.id)}
                          className={`p-3.5 rounded-lg border cursor-pointer transition transform active:scale-98 relative group ${
                            isSelected
                              ? 'bg-indigo-950/80 border-indigo-500 shadow-md ring-2 ring-indigo-500/50'
                              : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-950'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-2">
                              <div className={`p-1.5 rounded border ${getNodeBadgeColor(node.type)}`}>
                                {getNodeIcon(node.type)}
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-slate-100 group-hover:text-indigo-300 transition">
                                  {node.label}
                                </h4>
                                <span className="text-[10px] text-slate-400 font-mono block">
                                  {node.techName}
                                </span>
                              </div>
                            </div>
                            <span className="text-[9px] font-mono text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                              {node.protocol}
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-400 mt-2 line-clamp-2">
                            {node.description}
                          </p>

                          {isSelected && (
                            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Canvas Footer Legend */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-slate-400 text-[11px]">
            <div className="flex items-center space-x-3 font-mono">
              <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-sky-400 mr-1" /> Client</span>
              <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-400 mr-1" /> Gateway</span>
              <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-indigo-400 mr-1" /> Service</span>
              <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-400 mr-1" /> Database</span>
              <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-amber-400 mr-1" /> Cache/Queue</span>
            </div>
            <span>Click any node to inspect protocol & data flow</span>
          </div>

        </div>

        {/* Selected Component Inspector Drawer */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-800 shadow-xs flex flex-col justify-between">
          
          {activeNode ? (
            <div className="space-y-5">
              
              {/* Header */}
              <div>
                <div className="flex items-center space-x-2 text-[10px] text-indigo-600 font-bold uppercase tracking-widest mb-1">
                  <Info className="w-3.5 h-3.5" />
                  <span>Component Inspector</span>
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                    <span>{activeNode.label}</span>
                  </h3>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getNodeBadgeColor(activeNode.type)}`}>
                    {activeNode.layer}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Technology: {activeNode.techName}</p>
              </div>

              {/* Description */}
              <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 border-l-4 border-indigo-600">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Responsibility & Role</span>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  {activeNode.description}
                </p>
              </div>

              {/* Protocol & Communication */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Protocol</span>
                  <span className="font-bold text-indigo-600">{activeNode.protocol}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Component Type</span>
                  <span className="font-bold text-emerald-600 capitalize">{activeNode.type}</span>
                </div>
              </div>

              {/* Incoming Connections */}
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">
                  Incoming Inputs ({incomingEdges.length})
                </span>
                {incomingEdges.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No incoming direct links registered.</p>
                ) : (
                  <div className="space-y-1.5">
                    {incomingEdges.map((edge, idx) => {
                      const sourceNode = nodes.find(n => n.id === edge.from);
                      return (
                        <div key={idx} className="flex items-center justify-between text-xs bg-slate-50 p-2 rounded-lg border border-slate-200">
                          <span className="text-slate-800 font-medium">{sourceNode?.label || edge.from}</span>
                          <span className="text-[10px] font-mono text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200">
                            {edge.label} ({edge.protocol})
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Outgoing Connections */}
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">
                  Outgoing Connections ({outgoingEdges.length})
                </span>
                {outgoingEdges.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No outgoing direct links registered.</p>
                ) : (
                  <div className="space-y-1.5">
                    {outgoingEdges.map((edge, idx) => {
                      const targetNode = nodes.find(n => n.id === edge.to);
                      return (
                        <div key={idx} className="flex items-center justify-between text-xs bg-slate-50 p-2 rounded-lg border border-slate-200">
                          <span className="text-slate-800 font-medium">{targetNode?.label || edge.to}</span>
                          <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                            {edge.label} ({edge.protocol})
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              Select a component node from the canvas to view detailed architectural specifications.
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 text-[10px] font-mono text-slate-400 flex items-center justify-between">
            <span>C4 Container Blueprint</span>
            <span>v1.0.0</span>
          </div>

        </div>

      </div>

    </div>
  );
};
