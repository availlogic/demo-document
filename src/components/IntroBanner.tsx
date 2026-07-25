import React from 'react';
import { Eye, ShieldCheck, Zap } from 'lucide-react';

export const IntroBanner: React.FC = () => {
  return (
    <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200 border-l-4 border-l-blue-700 shadow-sm my-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-blue-600" />
            Interactive X-Ray Document AI Demonstration
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Select a sample document below to analyze zero-shot data extractions. <strong className="text-blue-900 font-semibold">Hover over or tap any extracted field</strong> in the panel to visually highlight its spatial origin on the document image with real-time SVG bounding boxes.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 text-xs font-medium text-slate-500 bg-white px-3 py-2 rounded-lg border border-slate-200">
          <div className="flex items-center gap-1 text-blue-700">
            <Eye className="w-4 h-4" />
            <span>X-Ray Provenance</span>
          </div>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-1 text-emerald-700">
            <ShieldCheck className="w-4 h-4" />
            <span>Math Compliance Audit</span>
          </div>
        </div>
      </div>
    </div>
  );
};
