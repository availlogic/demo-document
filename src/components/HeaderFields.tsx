import React from 'react';
import { HeaderField } from '../types';
import { Sparkles } from 'lucide-react';

interface HeaderFieldsProps {
  fields: HeaderField[];
  hoveredFieldId: string | null;
  onHoverField: (id: string | null) => void;
}

export const HeaderFields: React.FC<HeaderFieldsProps> = ({
  fields,
  hoveredFieldId,
  onHoverField,
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
          Extracted Header Metadata
        </h3>
        <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-blue-600" />
          {fields.length} Fields
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {fields.map((field) => {
          const isHovered = hoveredFieldId === field.id;

          return (
            <div
              key={field.id}
              onMouseEnter={() => onHoverField(field.id)}
              onMouseLeave={() => onHoverField(null)}
              onClick={() => onHoverField(isHovered ? null : field.id)}
              className={`p-2.5 rounded-lg border transition-all duration-150 cursor-pointer ${
                isHovered
                  ? 'bg-blue-50/80 border-blue-600 shadow-sm border-l-4 border-l-blue-700'
                  : 'bg-slate-50/50 border-slate-200 hover:border-blue-400 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-0.5">
                <span className="text-slate-500 font-medium">{field.fieldName}</span>
                <span className="text-[10px] font-mono font-medium px-1.5 py-0.2 rounded bg-slate-200/80 text-slate-700">
                  {(field.confidence * 100).toFixed(0)}%
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-900 font-mono truncate" title={field.value}>
                {field.value}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
