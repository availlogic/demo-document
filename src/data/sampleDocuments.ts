import { SampleDocument } from '../types';
import invoiceASvg from '../assets/samples/invoice-a.svg';
import receiptBSvg from '../assets/samples/receipt-b.svg';
import purchaseOrderCSvg from '../assets/samples/purchase-order-c.svg';
import contractDSvg from '../assets/samples/contract-d.svg';

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: 'sample-a',
    title: 'UK Business Invoice',
    subtitle: 'Apex Systems Ltd',
    category: 'invoice',
    imagePath: invoiceASvg,
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: false,
  },
  {
    id: 'sample-b',
    title: 'Retail Receipt',
    subtitle: 'CoffeeBean Express',
    category: 'receipt',
    imagePath: receiptBSvg,
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: false,
  },
  {
    id: 'sample-c',
    title: 'International PO',
    subtitle: 'Shanghai Electronics Co., Ltd',
    category: 'purchase_order',
    imagePath: purchaseOrderCSvg,
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: false,
  },
  {
    id: 'sample-d',
    title: 'Invoice with Errors',
    subtitle: 'Creative Design Studio',
    category: 'error_invoice',
    imagePath: contractDSvg,
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: true,
  },
];

