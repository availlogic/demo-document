import { ExtractionResult } from '../types';

/**
 * Generate formatted 2-space indented JSON string for export
 */
export function generateJsonExport(result: ExtractionResult): string {
  return JSON.stringify(result, null, 2);
}

/**
 * Escape string value for CSV field formatting
 */
function escapeCsv(val: string | number | undefined | null): string {
  if (val === undefined || val === null) return '""';
  const str = String(val);
  return `"${str.replace(/"/g, '""')}"`;
}

/**
 * Generate formatted CSV string with headers and escaped values
 */
export function generateCsvExport(result: ExtractionResult): string {
  const lines: string[] = [];
  lines.push('Document ID,Category,Field Name,Value / Description,Amount / Detail');

  // Header fields
  result.headerFields.forEach((field) => {
    lines.push(
      [
        escapeCsv(result.documentId),
        escapeCsv('Header'),
        escapeCsv(field.fieldName),
        escapeCsv(field.value),
        escapeCsv(`Confidence: ${(field.confidence * 100).toFixed(1)}%`),
      ].join(',')
    );
  });

  // Line Items
  result.lineItems.forEach((item) => {
    lines.push(
      [
        escapeCsv(result.documentId),
        escapeCsv('LineItem'),
        escapeCsv(`Qty: ${item.quantity} @ ${item.unitPrice.toFixed(2)}`),
        escapeCsv(item.description),
        escapeCsv(item.amount.toFixed(2)),
      ].join(',')
    );
  });

  // Totals
  lines.push(
    [escapeCsv(result.documentId), escapeCsv('Totals'), escapeCsv('Subtotal'), escapeCsv('Subtotal'), escapeCsv(result.totals.subtotal.toFixed(2))].join(',')
  );
  lines.push(
    [escapeCsv(result.documentId), escapeCsv('Totals'), escapeCsv('Tax Rate'), escapeCsv(`${(result.totals.taxRate * 100).toFixed(1)}%`), escapeCsv(result.totals.taxAmount.toFixed(2))].join(',')
  );
  lines.push(
    [escapeCsv(result.documentId), escapeCsv('Totals'), escapeCsv('Grand Total'), escapeCsv('Grand Total'), escapeCsv(result.totals.total.toFixed(2))].join(',')
  );

  return lines.join('\n');
}

/**
 * Client-side browser blob download helper
 */
export function downloadBlob(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
