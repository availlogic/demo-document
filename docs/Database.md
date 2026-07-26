# Database Schema & Data Models: Invoice Scanner Demo

- **Application Title**: Invoice Scanner Demo (`document.availlogic.com`)
- **Version**: 1.0.0
- **Storage Paradigm**: Client-side In-Memory Data Models, Pre-computed Static Datasets, Cloudflare KV Key-Value Store, Cloudflare Vectorize Index

---

## 1. Data Storage Architecture Overview

Phase 1 of the Invoice Scanner Demo operates **statelessly** on the serverless edge to uphold strict data privacy and zero persistent retention of user-submitted text. 

Storage and data structures fall into four distinct categories:
1. **TypeScript In-Memory Data Models**: Shared frontend and edge function type interfaces.
2. **Static Pre-computed Datasets**: Curated JSON datasets for Sample Documents A, B, C, and D.
3. **Cloudflare KV (`RATE_LIMIT_KV`)**: Key-value cache for tracking IP request counts.
4. **Cloudflare Vectorize (`demo-document-vectors`)**: Vector index for document vector search and Workers AI embeddings.

---

## 2. Core Data Models (TypeScript Definitions)

### 2.1 Sample Document Definition (`SampleDocument`)
Represents metadata for a sample document in the curated library.

```typescript
export interface SampleDocument {
  id: string;             // e.g. "sample-a"
  title: string;          // e.g. "UK Business Invoice"
  subtitle: string;       // e.g. "Apex Systems Ltd"
  category: 'invoice' | 'receipt' | 'purchase_order' | 'error_invoice';
  imagePath: string;      // e.g. "/samples/invoice-a.png"
  imageWidth: number;     // Original image pixel width (e.g. 800)
  imageHeight: number;    // Original image pixel height (e.g. 1100)
  hasValidationErrors: boolean; // Flag indicating if sample deliberately fails validation (Sample D)
}
```

### 2.2 Normalized Bounding Box (`BoundingBox`)
Represents relative coordinate bounding percentages ($0\% - 100\%$) for SVG overlays.

```typescript
export interface BoundingBox {
  fieldId: string;        // Unique identifier matching field key (e.g. "header-invoice-number")
  x: number;              // Left offset as percentage of image width (0 - 100)
  y: number;              // Top offset as percentage of image height (0 - 100)
  width: number;          // Bounding width as percentage of image width (0 - 100)
  height: number;         // Bounding height as percentage of image height (0 - 100)
}
```

### 2.3 Extraction Result Payload (`ExtractionResult`)
Complete structured extraction payload returned by sample loaders or live AI backend.

```typescript
export interface HeaderField {
  id: string;             // Identifier linking field to bounding box
  fieldName: string;      // Human-readable field label (e.g. "Invoice Number")
  value: string;          // Extracted field string value (e.g. "INV-2026-0847")
  confidence: number;     // AI confidence score (0.00 - 1.00)
  boundingBox?: BoundingBox;
}

export interface LineItem {
  id: string;
  description: string;    // Item description
  quantity: number;       // Unit count
  unitPrice: number;      // Unit price
  amount: number;         // Quantity * Unit Price
  boundingBox?: BoundingBox;
}

export interface FinancialTotals {
  subtotal: number;
  taxRate: number;        // Decimal (e.g. 0.20 for 20%)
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
  rule: string;           // Human-readable rule description
  passed: boolean;        // Validation pass/fail flag
  details?: string;       // Contextual variance explanation string
}

export interface ExtractionResult {
  documentId: string;
  headerFields: HeaderField[];
  lineItems: LineItem[];
  totals: FinancialTotals;
  validationResults: ValidationCheck[];
}
```

---

## 3. Static Pre-computed Datasets (`src/data/`)

Static pre-computed sample data modules avoid unnecessary LLM API costs while delivering instant responsiveness:

### 3.1 Sample Document Library Registry (`sampleDocuments.ts`)
```typescript
import { SampleDocument } from '../types';

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: 'sample-a',
    title: 'UK Business Invoice',
    subtitle: 'Apex Systems Ltd',
    category: 'invoice',
    imagePath: '/samples/invoice-a.png',
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: false,
  },
  {
    id: 'sample-b',
    title: 'Retail Receipt',
    subtitle: 'CoffeeBean Express',
    category: 'receipt',
    imagePath: '/samples/receipt-b.png',
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: false,
  },
  {
    id: 'sample-c',
    title: 'International PO',
    subtitle: 'Shanghai Electronics Co., Ltd',
    category: 'purchase_order',
    imagePath: '/samples/purchase-order-c.png',
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: false,
  },
  {
    id: 'sample-d',
    title: 'Invoice with Errors',
    subtitle: 'Creative Design Studio',
    category: 'error_invoice',
    imagePath: '/samples/contract-d.png',
    imageWidth: 800,
    imageHeight: 1100,
    hasValidationErrors: true,
  },
];
```

---

## 4. Cloudflare KV Storage Schema (`RATE_LIMIT_KV`)

Used by `functions/api/_middleware.ts` for tracking client IP rate limits using a Sliding Window Log algorithm.

### 4.1 Key Naming Convention
`rate:{client_ip}`

- `client_ip`: Client IPv4 or IPv6 address extracted exclusively from `CF-Connecting-IP` header (e.g., `203.0.113.195` or `2001:db8::1`).

### 4.2 Value Payload Structure
JSON array containing millisecond timestamps of recent requests within the sliding 1-hour window:
```json
[
  1721865000000,
  1721867400000
]
```

### 4.3 Cleanup & Expiration Policy
- **Sliding Window Filtering**: On every request, timestamps older than 1 hour (`now - ts >= 3600000ms`) are filtered out. This per-request filtering is the sole mechanism for purging expired entries from the array.
- **Key TTL (`expirationTtl: 3600`)**: Controls overall KV key lifespan for inactive IPs (key auto-deleted if no requests occur for 3600 seconds). TTL does NOT clean individual array elements.

### 4.4 Known Trade-Offs
1. **Eventual Consistency**: Cloudflare KV writes propagate to global edge nodes within tens of seconds. Concurrent requests to different edge nodes may briefly execute under separate counts.
2. **Non-atomic Read-Modify-Write**: Rapid concurrent requests from the same IP may read the same timestamp array before writeback.
These trade-offs are accepted for edge rate-limiting and anti-abuse protection without requiring Durable Objects.

---

## 5. Cloudflare Vectorize Index Schema (`demo-document-vectors`)

Configured in `wrangler.toml` for vector indexing via Cloudflare Workers AI embeddings.

- **Index Name**: `demo-document-vectors`
- **Embedding Model**: `@cf/baai/bge-small-en-v1.5`
- **Dimensions**: `384`
- **Distance Metric**: `Cosine`

### 5.1 Vector Payload Metadata
```json
{
  "id": "doc-chunk-8472",
  "values": [0.012, -0.045, 0.089, "... (384 dimensions total)"],
  "metadata": {
    "documentId": "sample-a",
    "fieldType": "header",
    "fieldName": "Vendor Name",
    "textChunk": "Apex Systems Ltd"
  }
}
```

---

## 6. Client Export Schemas (JSON & CSV Data Contracts)

### 6.1 JSON Export Schema (`exportUtils.ts`)
The exported `.json` file contains the complete `ExtractionResult` object formatted with 2-space indentation.

### 6.2 CSV Export Schema (`exportUtils.ts`)
The exported `.csv` file presents header metadata key-value rows followed by itemized line item rows:

```csv
"Document ID","sample-a"
"Vendor Name","Apex Systems Ltd"
"Invoice Number","INV-2026-0847"
"Invoice Date","15 July 2026"
"Subtotal","2350.00"
"Tax Amount","470.00"
"Total Amount","2820.00"

"Line Item #","Description","Quantity","Unit Price","Amount"
"1","Server Maintenance","2","800.00","1600.00"
"2","SSL Certificate Renewal","1","150.00","150.00"
"3","Cloud Hosting","1","500.00","500.00"
"4","DNS Management","1","100.00","100.00"
```
