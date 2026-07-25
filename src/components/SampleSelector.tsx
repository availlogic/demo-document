import React from 'react';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';
import { SampleDocument } from '../types';
import { FileText, Receipt, ShoppingBag, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface SampleSelectorProps {
  selectedSampleId: string;
  onSelectSample: (sample: SampleDocument) => void;
}

export const SampleSelector: React.FC<SampleSelectorProps> = ({
  selectedSampleId,
  onSelectSample,
}) => {
  const getCategoryIcon = (category: SampleDocument['category']) => {
    switch (category) {
      case 'invoice':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'receipt':
        return <Receipt className="w-4 h-4 text-amber-600" />;
      case 'purchase_order':
        return <ShoppingBag className="w-4 h-4 text-teal-600" />;
      case 'error_invoice':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
    }
  };

  return (
    <div className="my-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Select Sample Document:
        </span>
        <span className="text-xs text-slate-400">4 Curated Enterprise Samples</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SAMPLE_DOCUMENTS.map((sample) => {
          const isSelected = sample.id === selectedSampleId;

          return (
            <button
              key={sample.id}
              onClick={() => onSelectSample(sample)}
              className={`relative flex flex-col justify-between p-3.5 rounded-xl text-left transition-all duration-200 border ${
                isSelected
                  ? 'bg-white border-blue-700 shadow-md ring-2 ring-blue-700/20'
                  : 'bg-slate-50/80 border-slate-200 hover:bg-white hover:border-blue-400 hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center space-x-2">
                    {getCategoryIcon(sample.category)}
                    <span className="font-bold text-sm text-slate-900">{sample.title}</span>
                  </div>
                  {isSelected && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                      Active
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-500 font-medium truncate">{sample.subtitle}</p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                {sample.hasValidationErrors ? (
                  <span className="inline-flex items-center gap-1 text-red-600 font-medium bg-red-50 px-2 py-0.5 rounded text-[11px]">
                    <AlertTriangle className="w-3 h-3" />
                    Math Error Detected
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                    <CheckCircle2 className="w-3 h-3" />
                    100% Passed
                  </span>
                )}

                <span className="text-[11px] text-slate-400 font-mono">SVG 800x1100</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
