import { describe, it, expect } from 'vitest';
import { generateJsonExport, generateCsvExport } from '../../src/utils/exportUtils';
import { ExtractionResult } from '../../src/types';

describe('exportUtils', () => {
  const sampleResult: ExtractionResult = {
    documentId: 'sample-test',
    headerFields: [
      { id: 'h1', fieldName: 'Invoice Number', value: 'INV-999', confidence: 0.99 },
      { id: 'h2', fieldName: 'Vendor Name', value: 'Acme, Inc.', confidence: 0.95 },
    ],
    lineItems: [
      { id: 'l1', description: 'Widget "Deluxe"', quantity: 2, unitPrice: 50.0, amount: 100.0 },
    ],
    totals: {
      subtotal: 100.0,
      taxRate: 0.20,
      taxAmount: 20.0,
      total: 120.0,
    },
    validationResults: [
      { id: 'v1', rule: 'Line items sum equals subtotal', passed: true, details: '100.00 = 100.00' },
    ],
  };

  it('should generate valid formatted JSON string', () => {
    const jsonString = generateJsonExport(sampleResult);
    const parsed = JSON.parse(jsonString);

    expect(parsed.documentId).toBe('sample-test');
    expect(parsed.headerFields).toHaveLength(2);
    expect(jsonString).toContain('\n  "documentId": "sample-test"');
  });

  it('should generate properly escaped CSV string', () => {
    const csvString = generateCsvExport(sampleResult);

    expect(csvString).toContain('Document ID,Category,Field Name,Value / Description,Amount / Detail');
    expect(csvString).toContain('"sample-test","Header","Vendor Name","Acme, Inc."');
    expect(csvString).toContain('"sample-test","LineItem","Qty: 2 @ 50.00","Widget ""Deluxe""","100.00"');
  });
});

