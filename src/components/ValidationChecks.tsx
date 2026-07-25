import React from 'react';
import { ValidationCheck } from '../types';
import { CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';

interface ValidationChecksProps {
  checks: ValidationCheck[];
}

export const ValidationChecks: React.FC<ValidationChecksProps> = ({ checks }) => {
  const allPassed = checks.every((c) => c.passed);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          Automated Validation &amp; Compliance Audit
        </h3>
        <span
          className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
            allPassed
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
              : 'bg-red-100 text-red-800 border border-red-200 animate-pulse'
          }`}
        >
          {allPassed ? '100% Passed' : 'Audit Errors Detected'}
        </span>
      </div>

      <div className="space-y-2.5">
        {checks.map((check) => (
          <div
            key={check.id}
            className={`p-3 rounded-lg border flex flex-col gap-1 transition-all ${
              check.passed
                ? 'bg-emerald-50/50 border-emerald-200/80'
                : 'bg-red-50 border-red-300 ring-1 ring-red-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {check.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                )}
                <span
                  className={`text-xs font-semibold ${
                    check.passed ? 'text-slate-800' : 'text-red-900 font-bold'
                  }`}
                >
                  {check.rule}
                </span>
              </div>

              <span
                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                  check.passed
                    ? 'bg-emerald-200/60 text-emerald-900'
                    : 'bg-red-200 text-red-900'
                }`}
              >
                {check.passed ? 'Pass' : 'Fail'}
              </span>
            </div>

            {check.details && (
              <p
                className={`text-xs font-mono pl-6 ${
                  check.passed ? 'text-slate-500' : 'text-red-700 font-semibold'
                }`}
              >
                {check.details}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
