import React from 'react';
import { ExtractionResult } from '../types';
import { generateJsonExport, generateCsvExport, downloadBlob } from '../utils/exportUtils';
import { Download, FileCode, FileSpreadsheet } from 'lucide-react';

interface ExportButtonsProps {
  result: ExtractionResult;
}

export const ExportButtons: React.FC<ExportButtonsProps> = ({ result }) => {
  const handleExportJson = () => {
    const jsonStr = generateJsonExport(result);
    downloadBlob(jsonStr, `${result.documentId}-extraction.json`, 'application/json');
  };

  const handleExportCsv = () => {
    const csvStr = generateCsvExport(result);
    downloadBlob(csvStr, `${result.documentId}-extraction.csv`, 'text/csv');
  };

  return (
    <div className="bg-slate-50 rounded-xl border border-slate-200 p-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
      <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
        <Download className="w-4 h-4 text-blue-600" />
        <span>Export Extracted Data (Client-Side):</span>
      </div>

      <div className="flex items-center space-x-2.5 w-full sm:w-auto">
        <button
          onClick={handleExportJson}
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-slate-400 transition-colors shadow-xs"
        >
          <FileCode className="w-3.5 h-3.5 text-blue-600" />
          Export JSON
        </button>

        <button
          onClick={handleExportCsv}
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-slate-400 transition-colors shadow-xs"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
          Export CSV
        </button>
      </div>
    </div>
  );
};
