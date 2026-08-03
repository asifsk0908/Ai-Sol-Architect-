import React, { useRef } from 'react';
import { 
  Download, 
  Printer, 
  Compass, 
  CheckCircle2, 
  Calendar, 
  DollarSign, 
  ShieldCheck, 
  FileText
} from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { ArchitectureReport } from '../types';

interface ReportPdfViewProps {
  report: ArchitectureReport;
  onClose: () => void;
}

export const ReportPdfView: React.FC<ReportPdfViewProps> = ({ report, onClose }) => {
  const printRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (!printRef.current) return;

    try {
      const element = printRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const slug = report.requirements.title.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      pdf.save(`${slug}_architecture_report.pdf`);
    } catch (err) {
      console.error('PDF export error:', err);
      window.print();
    }
  };

  return (
    <div id="pdf-report-modal-overlay" className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs p-4 sm:p-6 flex flex-col items-center">
      
      {/* Sticky Action Header */}
      <div className="w-full max-w-4xl bg-slate-900 text-white rounded-2xl p-4 mb-4 flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-indigo-400" />
          <span className="font-bold text-sm">Export Architecture Blueprint PDF</span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            id="btn-print-window"
            type="button"
            onClick={() => window.print()}
            className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs px-3.5 py-2 rounded-xl transition border border-slate-700"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>

          <button
            id="btn-download-pdf-file"
            type="button"
            onClick={handleDownloadPDF}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>

          <button
            id="btn-close-pdf-modal"
            type="button"
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-xl text-xs transition"
          >
            Close
          </button>
        </div>
      </div>

      {/* Printable Report Document Container */}
      <div className="w-full max-w-4xl bg-white text-slate-900 rounded-3xl shadow-2xl p-8 sm:p-12 space-y-8 my-auto overflow-y-auto" ref={printRef}>
        
        {/* Document Header Banner */}
        <div className="border-b-2 border-indigo-600 pb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <Compass className="w-7 h-7 text-indigo-600" />
              <span className="font-bold text-xl tracking-tight text-slate-900">AI Solution Architect</span>
            </div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Enterprise Architecture Recommendation Report</p>
          </div>

          <div className="text-right text-xs font-mono text-slate-500">
            <span className="block font-bold text-slate-900">Document ID: {report.id}</span>
            <span>Date: {new Date(report.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Project Title & Pattern */}
        <div className="bg-slate-900 border-l-8 border-indigo-600 text-white p-6 rounded-xl space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Recommended Solution Blueprint</span>
          <h1 className="text-2xl font-bold text-white">{report.requirements.title}</h1>
          <div className="flex flex-wrap gap-2 pt-1 text-xs">
            <span className="bg-indigo-600 text-white px-3 py-1 rounded font-bold">
              Pattern: {report.recommendedPattern}
            </span>
            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded border border-slate-700 font-mono">
              Domain: {report.requirements.domain}
            </span>
            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded border border-slate-700 font-mono">
              Scale: {report.requirements.expectedUsers}
            </span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 border-b pb-1">1. Executive Architectural Summary</h2>
          <p className="text-xs text-slate-700 leading-relaxed font-normal whitespace-pre-wrap">
            {report.executiveSummary}
          </p>
        </div>

        {/* Key Architectural Decisions */}
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 border-b pb-1">2. Core Architectural Pillars</h2>
          <ul className="space-y-1.5 text-xs text-slate-800">
            {report.keyArchitecturalDecisions?.map((dec, idx) => (
              <li key={idx} className="flex items-start">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 shrink-0 mt-0.5" />
                <span>{dec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recommended Tech Stack */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 border-b pb-1">3. Technology Stack Specification</h2>
          <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
            <thead className="bg-slate-100 text-slate-700 font-semibold uppercase text-[10px]">
              <tr>
                <th className="p-2.5">Category</th>
                <th className="p-2.5">Technology</th>
                <th className="p-2.5">Selection Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {report.techStack?.map((item, idx) => (
                <tr key={idx}>
                  <td className="p-2.5 font-bold text-slate-900">{item.category}</td>
                  <td className="p-2.5 font-mono text-indigo-700">{item.name} v{item.version}</td>
                  <td className="p-2.5 text-slate-600">{item.whySelected}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cost Summary */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 border-b pb-1">4. Infrastructure Operating Costs</h2>
          <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
            <thead className="bg-slate-100 text-slate-700 font-semibold uppercase text-[10px]">
              <tr>
                <th className="p-2.5">Component</th>
                <th className="p-2.5">Service</th>
                <th className="p-2.5 text-right">Low Scale</th>
                <th className="p-2.5 text-right">Mid Scale</th>
                <th className="p-2.5 text-right">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {report.costEstimations?.map((item, idx) => (
                <tr key={idx}>
                  <td className="p-2.5 font-bold">{item.component}</td>
                  <td className="p-2.5 font-mono">{item.serviceName}</td>
                  <td className="p-2.5 text-right font-mono">${item.lowScaleCost}/mo</td>
                  <td className="p-2.5 text-right font-mono">${item.midScaleCost}/mo</td>
                  <td className="p-2.5 text-right font-mono">${item.enterpriseScaleCost}/mo</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sprint Roadmap */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 border-b pb-1">
            5. Agile Sprint Roadmap ({report.totalEstimatedWeeks} Weeks Total)
          </h2>
          <div className="space-y-2 text-xs">
            {report.sprintPlan?.map((sprint) => (
              <div key={sprint.sprintNumber} className="border border-slate-200 p-3 rounded-xl bg-slate-50">
                <div className="font-bold text-slate-900 flex justify-between">
                  <span>Sprint {sprint.sprintNumber}: {sprint.phaseName}</span>
                  <span className="font-mono text-indigo-600">{sprint.durationWeeks} Weeks</span>
                </div>
                <p className="text-slate-600 text-[11px] mt-1">Deliverables: {sprint.deliverables?.join(', ')}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-slate-200 text-center text-xs text-slate-400 font-mono">
          Report generated by AI Solution Architect Engine • Powered by Google Gemini AI
        </div>

      </div>

    </div>
  );
};
