import React from 'react';
import { ExtractionResult } from '../types';
import { HeaderFields } from './HeaderFields';
import { LineItemsTable } from './LineItemsTable';
import { TotalsSection } from './TotalsSection';
import { ValidationChecks } from './ValidationChecks';
import { ExportButtons } from './ExportButtons';

interface ExtractionPanelProps {
  result: ExtractionResult;
  hoveredFieldId: string | null;
  onHoverField: (id: string | null) => void;
}

export const ExtractionPanel: React.FC<ExtractionPanelProps> = ({
  result,
  hoveredFieldId,
  onHoverField,
}) => {
  return (
    <div className="space-y-4">
      <HeaderFields
        fields={result.headerFields}
        hoveredFieldId={hoveredFieldId}
        onHoverField={onHoverField}
      />

      <LineItemsTable
        items={result.lineItems}
        hoveredFieldId={hoveredFieldId}
        onHoverField={onHoverField}
      />

      <TotalsSection
        totals={result.totals}
        hoveredFieldId={hoveredFieldId}
        onHoverField={onHoverField}
      />

      <ValidationChecks checks={result.validationResults} />

      <ExportButtons result={result} />
    </div>
  );
};
