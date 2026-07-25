import { BoundingBox, ExtractionResult } from '../types';

export const SAMPLE_BOUNDING_BOXES: Record<string, BoundingBox[]> = {
  'sample-a': [
    { fieldId: 'header-invoice-number', x: 55, y: 12, width: 35, height: 4 },
    { fieldId: 'header-invoice-date', x: 55, y: 17, width: 35, height: 3.5 },
    { fieldId: 'header-due-date', x: 55, y: 21, width: 35, height: 3.5 },
    { fieldId: 'header-vendor-name', x: 10, y: 12, width: 38, height: 4.5 },
    { fieldId: 'header-vendor-address', x: 10, y: 17, width: 38, height: 7 },
    { fieldId: 'header-customer-name', x: 10, y: 26, width: 38, height: 4 },
    { fieldId: 'header-currency', x: 55, y: 26, width: 35, height: 3.5 },
    { fieldId: 'line-item-1', x: 10, y: 38, width: 80, height: 5 },
    { fieldId: 'line-item-2', x: 10, y: 44, width: 80, height: 5 },
    { fieldId: 'totals-subtotal', x: 50, y: 56, width: 40, height: 4 },
    { fieldId: 'totals-tax', x: 50, y: 61, width: 40, height: 4 },
    { fieldId: 'totals-total', x: 50, y: 67, width: 40, height: 5 },
  ],
  'sample-b': [
    { fieldId: 'header-invoice-number', x: 20, y: 14, width: 60, height: 3.5 },
    { fieldId: 'header-invoice-date', x: 20, y: 18, width: 60, height: 3.5 },
    { fieldId: 'header-vendor-name', x: 15, y: 6, width: 70, height: 5 },
    { fieldId: 'header-vendor-address', x: 15, y: 11, width: 70, height: 3 },
    { fieldId: 'header-currency', x: 20, y: 22, width: 60, height: 3 },
    { fieldId: 'line-item-1', x: 10, y: 30, width: 80, height: 4.5 },
    { fieldId: 'line-item-2', x: 10, y: 35, width: 80, height: 4.5 },
    { fieldId: 'line-item-3', x: 10, y: 40, width: 80, height: 4.5 },
    { fieldId: 'totals-subtotal', x: 40, y: 50, width: 50, height: 4 },
    { fieldId: 'totals-tax', x: 40, y: 55, width: 50, height: 4 },
    { fieldId: 'totals-total', x: 40, y: 62, width: 50, height: 5 },
  ],
  'sample-c': [
    { fieldId: 'header-invoice-number', x: 55, y: 10, width: 35, height: 4 },
    { fieldId: 'header-invoice-date', x: 55, y: 15, width: 35, height: 3.5 },
    { fieldId: 'header-vendor-name', x: 10, y: 10, width: 40, height: 4.5 },
    { fieldId: 'header-vendor-address', x: 10, y: 15, width: 40, height: 7 },
    { fieldId: 'header-customer-name', x: 10, y: 24, width: 40, height: 4 },
    { fieldId: 'header-currency', x: 55, y: 20, width: 35, height: 3.5 },
    { fieldId: 'line-item-1', x: 10, y: 36, width: 80, height: 5 },
    { fieldId: 'line-item-2', x: 10, y: 42, width: 80, height: 5 },
    { fieldId: 'totals-subtotal', x: 50, y: 54, width: 40, height: 4 },
    { fieldId: 'totals-tax', x: 50, y: 59, width: 40, height: 4 },
    { fieldId: 'totals-total', x: 50, y: 65, width: 40, height: 5 },
  ],
  'sample-d': [
    { fieldId: 'header-invoice-number', x: 55, y: 12, width: 35, height: 4 },
    { fieldId: 'header-invoice-date', x: 55, y: 17, width: 35, height: 3.5 },
    { fieldId: 'header-due-date', x: 55, y: 21, width: 35, height: 3.5 },
    { fieldId: 'header-vendor-name', x: 10, y: 12, width: 38, height: 4.5 },
    { fieldId: 'header-vendor-address', x: 10, y: 17, width: 38, height: 7 },
    { fieldId: 'header-customer-name', x: 10, y: 26, width: 38, height: 4 },
    { fieldId: 'header-currency', x: 55, y: 26, width: 35, height: 3.5 },
    { fieldId: 'line-item-1', x: 10, y: 38, width: 80, height: 5 },
    { fieldId: 'line-item-2', x: 10, y: 44, width: 80, height: 5 },
    { fieldId: 'totals-subtotal', x: 50, y: 56, width: 40, height: 4 },
    { fieldId: 'totals-tax', x: 50, y: 61, width: 40, height: 4 },
    { fieldId: 'totals-total', x: 50, y: 67, width: 40, height: 5 },
  ]
};

export const SAMPLE_EXTRACTIONS: Record<string, ExtractionResult> = {
  'sample-a': {
    documentId: 'sample-a',
    headerFields: [
      { id: 'header-invoice-number', fieldName: 'Invoice Number', value: 'INV-2026-0847', confidence: 0.99 },
      { id: 'header-invoice-date', fieldName: 'Invoice Date', value: '15 July 2026', confidence: 0.98 },
      { id: 'header-due-date', fieldName: 'Due Date', value: '15 August 2026', confidence: 0.97 },
      { id: 'header-vendor-name', fieldName: 'Vendor Name', value: 'Apex Systems Ltd', confidence: 0.99 },
      { id: 'header-vendor-address', fieldName: 'Vendor Address', value: '123 Innovation Way, London, EC1A 1BB', confidence: 0.95 },
      { id: 'header-customer-name', fieldName: 'Customer Name', value: 'AvailLogic Technologies UK Ltd', confidence: 0.96 },
      { id: 'header-currency', fieldName: 'Currency', value: 'GBP', confidence: 0.99 },
      { id: 'header-payment-terms', fieldName: 'Payment Terms', value: 'Net 30', confidence: 0.94 },
    ],
    lineItems: [
      { id: 'line-item-1', description: 'Enterprise Cloud Server Infrastructure Maintenance', quantity: 2, unitPrice: 800.00, amount: 1600.00 },
      { id: 'line-item-2', description: 'SSL Certificate Auto-Renewal (Wildcard Domain)', quantity: 1, unitPrice: 150.00, amount: 150.00 },
    ],
    totals: {
      subtotal: 1750.00,
      taxRate: 0.20,
      taxAmount: 350.00,
      total: 2100.00,
    },
    validationResults: [
      { id: 'val-1', rule: 'Line Items Sum Equals Subtotal', passed: true, details: '1,750.00 = 1,750.00' },
      { id: 'val-2', rule: 'Tax Calculation Correct', passed: true, details: '350.00 = 20% of 1,750.00' },
      { id: 'val-3', rule: 'Subtotal + Tax Equals Total', passed: true, details: '2,100.00 = 1,750.00 + 350.00' },
      { id: 'val-4', rule: 'Invoice Date Precedes Due Date', passed: true, details: '15 July 2026 <= 15 August 2026' },
      { id: 'val-5', rule: 'Required Fields Present', passed: true, details: 'Invoice #, Date, Vendor, Total present' },
    ],
  },

  'sample-b': {
    documentId: 'sample-b',
    headerFields: [
      { id: 'header-invoice-number', fieldName: 'Receipt #', value: 'REC-908234', confidence: 0.99 },
      { id: 'header-invoice-date', fieldName: 'Date', value: '2026-07-24', confidence: 0.98 },
      { id: 'header-vendor-name', fieldName: 'Merchant', value: 'CoffeeBean Express', confidence: 0.99 },
      { id: 'header-vendor-address', fieldName: 'Location', value: 'Terminal 5, Heathrow Airport, London', confidence: 0.93 },
      { id: 'header-currency', fieldName: 'Currency', value: 'GBP', confidence: 0.99 },
    ],
    lineItems: [
      { id: 'line-item-1', description: 'Artisanal Flat White (Large)', quantity: 2, unitPrice: 4.50, amount: 9.00 },
      { id: 'line-item-2', description: 'Almond Croissant', quantity: 2, unitPrice: 3.50, amount: 7.00 },
      { id: 'line-item-3', description: 'Sparkling Mineral Water 500ml', quantity: 1, unitPrice: 2.50, amount: 2.50 },
    ],
    totals: {
      subtotal: 18.50,
      taxRate: 0.20,
      taxAmount: 3.70,
      total: 22.20,
    },
    validationResults: [
      { id: 'val-1', rule: 'Line Items Sum Equals Subtotal', passed: true, details: '18.50 = 18.50' },
      { id: 'val-2', rule: 'Tax Calculation Correct', passed: true, details: '3.70 = 20% of 18.50' },
      { id: 'val-3', rule: 'Subtotal + Tax Equals Total', passed: true, details: '22.20 = 18.50 + 3.70' },
      { id: 'val-4', rule: 'Invoice Date Precedes Due Date', passed: true, details: 'Same-day cash receipt' },
      { id: 'val-5', rule: 'Required Fields Present', passed: true, details: 'Receipt #, Date, Merchant, Total present' },
    ],
  },

  'sample-c': {
    documentId: 'sample-c',
    headerFields: [
      { id: 'header-invoice-number', fieldName: 'PO Number', value: 'PO-2026-SH-992', confidence: 0.99 },
      { id: 'header-invoice-date', fieldName: 'PO Date', value: '2026-07-10', confidence: 0.97 },
      { id: 'header-vendor-name', fieldName: 'Supplier Name', value: 'Shanghai Electronics Co., Ltd', confidence: 0.98 },
      { id: 'header-vendor-address', fieldName: 'Supplier Address', value: '88 Zhangjiang Hi-Tech Park, Shanghai, China', confidence: 0.92 },
      { id: 'header-customer-name', fieldName: 'Buyer Name', value: 'AvailLogic Global Hardware Logistics', confidence: 0.96 },
      { id: 'header-currency', fieldName: 'Currency', value: 'USD', confidence: 0.99 },
    ],
    lineItems: [
      { id: 'line-item-1', description: 'ARM64 Industrial IoT Sensor Module Kit', quantity: 50, unitPrice: 120.00, amount: 6000.00 },
      { id: 'line-item-2', description: 'High-Gain Antennas & RF Cable Assemblies', quantity: 100, unitPrice: 15.00, amount: 1500.00 },
    ],
    totals: {
      subtotal: 7500.00,
      taxRate: 0.00,
      taxAmount: 0.00,
      total: 7500.00,
    },
    validationResults: [
      { id: 'val-1', rule: 'Line Items Sum Equals Subtotal', passed: true, details: '7,500.00 = 7,500.00' },
      { id: 'val-2', rule: 'Tax Calculation Correct', passed: true, details: 'Exempt / Zero-rated international PO' },
      { id: 'val-3', rule: 'Subtotal + Tax Equals Total', passed: true, details: '7,500.00 = 7,500.00 + 0.00' },
      { id: 'val-4', rule: 'Invoice Date Precedes Due Date', passed: true, details: 'Valid PO issuance date' },
      { id: 'val-5', rule: 'Required Fields Present', passed: true, details: 'PO #, Date, Supplier, Total present' },
    ],
  },

  'sample-d': {
    documentId: 'sample-d',
    headerFields: [
      { id: 'header-invoice-number', fieldName: 'Invoice Number', value: 'INV-2026-ERR', confidence: 0.98 },
      { id: 'header-invoice-date', fieldName: 'Invoice Date', value: '2026-07-20', confidence: 0.97 },
      { id: 'header-due-date', fieldName: 'Due Date', value: '2026-08-20', confidence: 0.96 },
      { id: 'header-vendor-name', fieldName: 'Vendor Name', value: 'Creative Design Studio', confidence: 0.99 },
      { id: 'header-vendor-address', fieldName: 'Vendor Address', value: '45 Design Quarter, Soho, London', confidence: 0.94 },
      { id: 'header-customer-name', fieldName: 'Customer Name', value: 'AvailLogic Marketing Dept', confidence: 0.95 },
      { id: 'header-currency', fieldName: 'Currency', value: 'GBP', confidence: 0.99 },
    ],
    lineItems: [
      { id: 'line-item-1', description: 'Brand Identity & Vector Assets Design', quantity: 1, unitPrice: 2000.00, amount: 2000.00 },
      { id: 'line-item-2', description: 'UI/UX Mockups & Interactive Prototypes', quantity: 1, unitPrice: 750.00, amount: 750.00 },
    ],
    totals: {
      subtotal: 2000.00, // INTENTIONAL INCORRECT SUBTOTAL! Actual sum of line items is 2750.00
      taxRate: 0.20,
      taxAmount: 400.00, // 20% of 2000.00
      total: 2400.00,
    },
    validationResults: [
      { id: 'val-1', rule: 'Line Items Sum Equals Subtotal', passed: false, details: 'Expected 2,750.00, found 2,000.00' },
      { id: 'val-2', rule: 'Tax Calculation Correct', passed: true, details: '400.00 = 20% of 2,000.00' },
      { id: 'val-3', rule: 'Subtotal + Tax Equals Total', passed: true, details: '2,400.00 = 2,000.00 + 400.00' },
      { id: 'val-4', rule: 'Invoice Date Precedes Due Date', passed: true, details: '2026-07-20 <= 2026-08-20' },
      { id: 'val-5', rule: 'Required Fields Present', passed: true, details: 'Invoice #, Date, Vendor, Total present' },
    ],
  },
};
