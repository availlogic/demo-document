import React from 'react';
import { FileText, Sparkles } from 'lucide-react';

export const Topbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Brand Logo & Application Title */}
        <div className="flex items-center space-x-3">
          <a
            href="https://availlogic.com"
            target="_self"
            className="flex items-center space-x-2 text-blue-700 hover:text-blue-800 transition-colors"
            title="AvailLogic AI Home"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-700 text-white flex items-center justify-center font-bold text-lg shadow-sm">
              A
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">
              Avail<span className="text-blue-700">Logic</span>
            </span>
          </a>

          <div className="h-5 w-px bg-slate-300 mx-2 hidden sm:block" />

          <div className="flex items-center space-x-2">
            <h1 className="text-base font-semibold text-slate-800 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-blue-600" />
              Invoice Scanner
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
              <Sparkles className="w-3 h-3" />
              Document AI Showcase
            </span>
          </div>
        </div>

        {/* Topbar Right Badge / Status */}
        <div className="hidden md:flex items-center space-x-4 text-xs text-slate-500 font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Cloudflare Edge Live
          </span>
          <span className="text-slate-300">|</span>
          <span>v1.0.0</span>
        </div>
      </div>
    </header>
  );
};
