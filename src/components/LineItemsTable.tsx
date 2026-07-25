import React from 'react';
import { LineItem } from '../types';

interface LineItemsTableProps {
  items: LineItem[];
  hoveredFieldId: string | null;
  onHoverField: (id: string | null) => void;
}

export const LineItemsTable: React.FC<LineItemsTableProps> = ({
  items,
  hoveredFieldId,
  onHoverField,
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
          Extracted Line Items
        </h3>
        <span className="text-xs text-slate-500 font-mono">{items.length} Items</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200">
              <th className="py-2 px-3 rounded-l">Description</th>
              <th className="py-2 px-2 text-center">Qty</th>
              <th className="py-2 px-2 text-right">Unit Price</th>
              <th className="py-2 px-3 text-right rounded-r">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {items.map((item) => {
              const isHovered = hoveredFieldId === item.id;

              return (
                <tr
                  key={item.id}
                  onMouseEnter={() => onHoverField(item.id)}
                  onMouseLeave={() => onHoverField(null)}
                  onClick={() => onHoverField(isHovered ? null : item.id)}
                  className={`transition-colors cursor-pointer ${
                    isHovered
                      ? 'bg-blue-50/90 font-semibold border-l-4 border-l-blue-700'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="py-2.5 px-3 font-sans text-slate-900 font-medium">
                    {item.description}
                  </td>
                  <td className="py-2.5 px-2 text-center text-slate-600">{item.quantity}</td>
                  <td className="py-2.5 px-2 text-right text-slate-600">
                    {item.unitPrice.toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3 text-right font-bold text-slate-900">
                    {item.amount.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
