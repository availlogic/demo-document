import { describe, it, expect } from 'vitest';
import { validateExtraction } from '../../src/utils/validationEngine';
import { HeaderField, LineItem, FinancialTotals } from '../../src/types';

describe('validationEngine', () => {
  it('should pass all validation rules when data is mathematically consistent', () => {
    const headerFields: HeaderField[] = [
      { id: 'h1', fieldName: 'Invoice Number', value: 'INV-100', confidence: 0.99 },
      { id: 'h2', fieldName: 'Invoice Date', value: '2026-07-01', confidence: 0.98 },
      { id: 'h3', fieldName: 'Due Date', value: '2026-07-30', confidence: 0.97 },
      { id: 'h4', fieldName: 'Vendor Name', value: 'Test Corp', confidence: 0.99 },
    ];

    const lineItems: LineItem[] = [
      { id: 'l1', description: 'Widget A', quantity: 2, unitPrice: 100, amount: 200 },
      { id: 'l2', description: 'Widget B', quantity: 1, unitPrice: 300, amount: 300 },
    ];

    const totals: FinancialTotals = {
      subtotal: 500,
      taxRate: 0.20,
      taxAmount: 100,
      total: 600,
    };

    const results = validateExtraction(headerFields, lineItems, totals);

    expect(results).toHaveLength(5);
    expect(results.every((r) => r.passed)).toBe(true);
  });

  it('should detect line item sum mismatch and report exact variance (Rule 1 failure)', () => {
    const headerFields: HeaderField[] = [
      { id: 'h1', fieldName: 'Invoice Number', value: 'INV-ERR', confidence: 0.99 },
      { id: 'h2', fieldName: 'Invoice Date', value: '2026-07-01', confidence: 0.98 },
      { id: 'h4', fieldName: 'Vendor Name', value: 'Bad Vendor', confidence: 0.99 },
    ];

    const lineItems: LineItem[] = [
      { id: 'l1', description: 'Item A', quantity: 1, unitPrice: 2000, amount: 2000 },
      { id: 'l2', description: 'Item B', quantity: 1, unitPrice: 750, amount: 750 },
    ];

    // Actual sum of line items is 2750, but subtotal claims 2000
    const totals: FinancialTotals = {
      subtotal: 2000,
      taxRate: 0.20,
      taxAmount: 400,
      total: 2400,
    };

    const results = validateExtraction(headerFields, lineItems, totals);
    const rule1 = results.find((r) => r.rule.toLowerCase().includes('line items sum'));

    expect(rule1).toBeDefined();
    expect(rule1?.passed).toBe(false);
    expect(rule1?.details).toContain('Expected 2,750.00, found 2,000.00');
  });

  it('should detect tax calculation mismatch (Rule 2 failure)', () => {
    const headerFields: HeaderField[] = [
      { id: 'h1', fieldName: 'Invoice Number', value: 'INV-TAX-ERR', confidence: 0.99 },
    ];
    const lineItems: LineItem[] = [
      { id: 'l1', description: 'Service', quantity: 1, unitPrice: 1000, amount: 1000 },
    ];
    const totals: FinancialTotals = {
      subtotal: 1000,
      taxRate: 0.20,
      taxAmount: 300, // Should be 200
      total: 1300,
    };

    const results = validateExtraction(headerFields, lineItems, totals);
    const rule2 = results.find((r) => r.rule.toLowerCase().includes('tax calculation'));

    expect(rule2?.passed).toBe(false);
    expect(rule2?.details).toContain('Expected 200.00, found 300.00');
  });
});
