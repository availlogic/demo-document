export interface SampleDocument {
  id: string;
  title: string;
  subtitle: string;
  category: 'invoice' | 'receipt' | 'purchase_order' | 'error_invoice';
  imagePath: string;
  imageWidth: number;
  imageHeight: number;
  hasValidationErrors: boolean;
}

export interface BoundingBox {
  fieldId: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface HeaderField {
  id: string;
  fieldName: string;
  value: string;
  confidence: number;
  boundingBox?: BoundingBox;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
  boundingBox?: BoundingBox;
}

export interface FinancialTotals {
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  boundingBoxes?: {
    subtotal?: BoundingBox;
    tax?: BoundingBox;
    total?: BoundingBox;
  };
}

export interface ValidationCheck {
  id: string;
  rule: string;
  passed: boolean;
  details?: string;
}

export interface ExtractionResult {
  documentId: string;
  headerFields: HeaderField[];
  lineItems: LineItem[];
  totals: FinancialTotals;
  validationResults: ValidationCheck[];
}

export interface ExtractApiRequest {
  text: string;
}

export interface ExtractApiResponse {
  documentId?: string;
  headerFields?: HeaderField[];
  lineItems?: LineItem[];
  totals?: FinancialTotals;
  validationResults?: ValidationCheck[];
  error?: string;
  message?: string;
}
