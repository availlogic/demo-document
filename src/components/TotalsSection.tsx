import React from 'react';
import { FinancialTotals } from '../types';

interface TotalsSectionProps {
  totals: FinancialTotals;
  hoveredFieldId: string | null;
  onHoverField: (id: string | null) => void;
}

export const TotalsSection: React.FC<TotalsSectionProps> = ({
  totals,
  hoveredFieldId,
  onHoverField,
}) => {
  const isSubtotalHovered = hoveredFieldId === 'totals-subtotal';
  const isTaxHovered = hoveredFieldId === 'totals-tax';
  const isTotalHovered = hoveredFieldId === 'totals-total';

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
          Financial Totals Summary
        </h3>
      </div>

      <div className="space-y-2 font-mono text-sm">
        {/* Subtotal */}
        <div
          onMouseEnter={() => onHoverField('totals-subtotal')}
          onMouseLeave={() => onHoverField(null)}
          onClick={() => onHoverField(isSubtotalHovered ? null : 'totals-subtotal')}
          className={`flex items-center justify-between p-2 rounded transition-colors cursor-pointer ${
            isSubtotalHovered ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-slate-50'
          }`}
        >
          <span className="text-slate-600 font-sans text-xs">Subtotal</span>
          <span className="font-semibold text-slate-900">{totals.subtotal.toFixed(2)}</span>
        </div>

        {/* Tax */}
        <div
          onMouseEnter={() => onHoverField('totals-tax')}
          onMouseLeave={() => onHoverField(null)}
          onClick={() => onHoverField(isTaxHovered ? null : 'totals-tax')}
          className={`flex items-center justify-between p-2 rounded transition-colors cursor-pointer ${
            isTaxHovered ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-slate-50'
          }`}
        >
          <span className="text-slate-600 font-sans text-xs">
            Tax ({(totals.taxRate * 100).toFixed(0)}%)
          </span>
          <span className="font-semibold text-slate-900">{totals.taxAmount.toFixed(2)}</span>
        </div>

        <div className="border-t border-slate-200 my-1"></div>

        {/* Grand Total */}
        <div
          onMouseEnter={() => onHoverField('totals-total')}
          onMouseLeave={() => onHoverField(null)}
          onClick={() => onHoverField(isTotalHovered ? null : 'totals-total')}
          className={`flex items-center justify-between p-2.5 rounded-lg transition-colors cursor-pointer ${
            isTotalHovered
              ? 'bg-blue-100/80 border-l-4 border-blue-700'
              : 'bg-blue-50/50 hover:bg-blue-50'
          }`}
        >
          <span className="font-bold font-sans text-slate-900">GRAND TOTAL DUE</span>
          <span className="text-lg font-bold text-blue-700">{totals.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};
