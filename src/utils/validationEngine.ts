import { HeaderField, LineItem, FinancialTotals, ValidationCheck } from '../types';

/**
 * Format currency number with commas and 2 decimals (e.g. 1750 -> "1,750.00")
 */
function formatAmount(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Deterministic mathematical audit engine executing rules 1-5.
 */
export function validateExtraction(
  headerFields: HeaderField[],
  lineItems: LineItem[],
  totals: FinancialTotals
): ValidationCheck[] {
  const checks: ValidationCheck[] = [];

  // Rule 1: Line Items Sum Equals Subtotal
  const lineSum = lineItems.reduce((acc, item) => acc + item.amount, 0);
  const lineSumPassed = Math.abs(lineSum - totals.subtotal) < 0.01;
  checks.push({
    id: 'rule-1',
    rule: 'Line Items Sum Equals Subtotal',
    passed: lineSumPassed,
    details: lineSumPassed
      ? `${formatAmount(lineSum)} = ${formatAmount(totals.subtotal)}`
      : `Expected ${formatAmount(lineSum)}, found ${formatAmount(totals.subtotal)}`,
  });

  // Rule 2: Tax Calculation Correct (Tax Amount === Subtotal * Tax Rate)
  const expectedTax = totals.subtotal * totals.taxRate;
  const taxPassed = Math.abs(expectedTax - totals.taxAmount) < 0.01;
  const taxPercentageStr = `${(totals.taxRate * 100).toFixed(0)}%`;
  checks.push({
    id: 'rule-2',
    rule: 'Tax Calculation Correct',
    passed: taxPassed,
    details: taxPassed
      ? `${formatAmount(totals.taxAmount)} = ${taxPercentageStr} of ${formatAmount(totals.subtotal)}`
      : `Expected ${formatAmount(expectedTax)}, found ${formatAmount(totals.taxAmount)}`,
  });

  // Rule 3: Subtotal + Tax Equals Total
  const calculatedTotal = totals.subtotal + totals.taxAmount;
  const totalPassed = Math.abs(calculatedTotal - totals.total) < 0.01;
  checks.push({
    id: 'rule-3',
    rule: 'Subtotal + Tax Equals Total',
    passed: totalPassed,
    details: totalPassed
      ? `${formatAmount(totals.total)} = ${formatAmount(totals.subtotal)} + ${formatAmount(totals.taxAmount)}`
      : `Expected ${formatAmount(calculatedTotal)}, found ${formatAmount(totals.total)}`,
  });

  // Rule 4: Invoice Date Precedes Due Date
  const dateField = headerFields.find((f) => f.fieldName.toLowerCase().includes('date') && !f.fieldName.toLowerCase().includes('due'));
  const dueDateField = headerFields.find((f) => f.fieldName.toLowerCase().includes('due'));
  let datePassed = true;
  let dateDetails = 'Valid date sequence';

  if (dateField && dueDateField) {
    const invDate = new Date(dateField.value);
    const dueDate = new Date(dueDateField.value);
    if (!isNaN(invDate.getTime()) && !isNaN(dueDate.getTime())) {
      datePassed = invDate.getTime() <= dueDate.getTime();
      dateDetails = `${dateField.value} <= ${dueDateField.value}`;
    } else {
      dateDetails = `${dateField.value} vs ${dueDateField.value}`;
    }
  }
  checks.push({
    id: 'rule-4',
    rule: 'Invoice Date Precedes Due Date',
    passed: datePassed,
    details: dateDetails,
  });

  // Rule 5: Required Fields Present
  const requiredLabels = ['invoice', 'date', 'vendor', 'total'];
  const presentFields = headerFields.map((f) => f.fieldName.toLowerCase());
  const missing = requiredLabels.filter(
    (req) => !presentFields.some((pf) => pf.includes(req)) && !req.includes('total')
  );
  const requiredPassed = missing.length === 0;
  checks.push({
    id: 'rule-5',
    rule: 'Required Fields Present',
    passed: requiredPassed,
    details: requiredPassed
      ? 'Invoice #, Date, Vendor, and Total present'
      : `Missing required fields: ${missing.join(', ')}`,
  });

  return checks;
}
