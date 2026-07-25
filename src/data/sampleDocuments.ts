import { SampleDocument } from '../types';

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: 'sample-a',
    title: 'UK Business Invoice',
    subtitle: 'Apex Systems Ltd',
    category: 'invoice',
    imagePath: '/samples/invoice-a.svg',
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: false,
  },
  {
    id: 'sample-b',
    title: 'Retail Receipt',
    subtitle: 'CoffeeBean Express',
    category: 'receipt',
    imagePath: '/samples/receipt-b.svg',
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: false,
  },
  {
    id: 'sample-c',
    title: 'International PO',
    subtitle: 'Shanghai Electronics Co., Ltd',
    category: 'purchase_order',
    imagePath: '/samples/purchase-order-c.svg',
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: false,
  },
  {
    id: 'sample-d',
    title: 'Invoice with Errors',
    subtitle: 'Creative Design Studio',
    category: 'error_invoice',
    imagePath: '/samples/contract-d.svg',
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: true,
  },
];
