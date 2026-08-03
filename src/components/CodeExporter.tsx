import React, { useState } from 'react';
import { 
  Code, 
  Copy, 
  Check, 
  Download, 
  FileText, 
  FolderGit2, 
  Terminal, 
  Cpu, 
  FileCode, 
  CheckCircle2
} from 'lucide-react';
import { CodeSnippetTemplate } from '../types';

interface CodeExporterProps {
  files: CodeSnippetTemplate[];
  projectTitle: string;
}

export const CodeExporter: React.FC<CodeExporterProps> = ({ files, projectTitle }) => {
  const [activeFileIndex, setActiveFileIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const activeFile = files[activeFileIndex] || files[0];

  const handleCopyCode = () => {
    if (activeFile) {
      navigator.clipboard.writeText(activeFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadFile = (file: CodeSnippetTemplate) => {
    const element = document.createElement('a');
    const blob = new Blob([file.code], { type: 'text/plain' });
    element.href = URL.createObjectURL(blob);
    element.download = file.filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadAll = () => {
    files.forEach((file) => {
      handleDownloadFile(file);
    });
  };

  return (
    <div id="code-exporter-container" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 border-l-4 border-indigo-600 rounded-xl p-5 text-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">Starter Code Repository Generator</span>
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] px-2 py-0.5 rounded font-bold">
              Python FastAPI + Docker + Terraform
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 mt-0.5">Generated Architecture Starter Files</h3>
        </div>

        <button
          id="btn-download-all-code"
          type="button"
          onClick={handleDownloadAll}
          className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-xs transition"
        >
          <Download className="w-4 h-4" />
          <span>Download Repository Files</span>
        </button>
      </div>

      {/* Main File Explorer & Code View Split */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-xs">
        
        {/* File Tree Side Panel */}
        <div className="space-y-2 lg:border-r lg:border-slate-800 lg:pr-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block px-2 mb-2">
            Generated Files ({files.length})
          </span>

          <div className="space-y-1">
            {files.map((f, idx) => {
              const isActive = activeFileIndex === idx;
              return (
                <button
                  key={idx}
                  id={`file-tree-item-${f.filename.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  type="button"
                  onClick={() => setActiveFileIndex(idx)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono flex items-center justify-between transition ${
                    isActive
                      ? 'bg-indigo-950 text-indigo-300 border border-indigo-500 font-bold'
                      : 'text-slate-400 hover:bg-slate-950 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <div className="flex items-center space-x-2 truncate">
                    <FileCode className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span className="truncate">{f.filename}</span>
                  </div>
                  <span className="text-[10px] uppercase text-slate-500 font-mono">{f.language}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Code Content Viewer */}
        <div className="lg:col-span-3 flex flex-col justify-between space-y-4">
          
          {/* File Toolbar */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h4 className="text-sm font-mono font-bold text-slate-100 flex items-center space-x-2">
                <span>{activeFile.filename}</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-normal">
                  {activeFile.language}
                </span>
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                {activeFile.description}
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                id="btn-copy-active-code"
                type="button"
                onClick={handleCopyCode}
                className="flex items-center space-x-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 transition"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>

              <button
                id="btn-download-single-file"
                type="button"
                onClick={() => handleDownloadFile(activeFile)}
                className="flex items-center space-x-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 transition"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" />
                <span>Download File</span>
              </button>
            </div>
          </div>

          {/* Code Text Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 overflow-x-auto max-h-[450px]">
            <pre className="font-mono text-xs text-slate-200 leading-relaxed whitespace-pre font-normal">
              {activeFile.code}
            </pre>
          </div>

        </div>

      </div>

    </div>
  );
};
