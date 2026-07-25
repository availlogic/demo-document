# Demo 4: Invoice Scanner

> **Project**: AI Invoice & Receipt Data Extraction with Visual Annotation
> **Subdomain**: `document.availlogic.com`
> **Service**: Document AI
> **Target Industry**: Finance / Accounting / Procurement / Supply Chain

---

## 1. Overview

This demo showcases AI-powered document data extraction. Visitors select from pre-built invoice/receipt samples, and watch as the AI extracts structured data (invoice number, dates, line items, totals, tax) and maps each field back to its visual position on the document. The bounding box overlay creates a compelling "X-ray vision" effect that makes the AI's understanding tangible.

The core value proposition: AI can **read and understand** business documents, extracting structured data that flows directly into your accounting systems - eliminating manual data entry.

---

## 2. Target Audience & Pain Point

**Audience**: Finance managers, accounts payable teams, procurement officers, and bookkeepers.

**Pain Point**: Every month, the accounts payable team manually processes dozens to hundreds of invoices. Each one requires reading the document, identifying the vendor, invoice number, dates, line items, tax amounts, and totals, then typing all of this into the accounting system. This is slow (5-10 minutes per invoice), error-prone (transposed digits, missed line items), and mind-numbing work that could be automated.

---

## 3. UI/UX Design

### 3.1 Overall Layout

Light mode only. Color palette inspired by financial/accounting tools - clean whites, professional navy/slate, with a crisp blue as primary accent (precise, reliable, professional).

```
┌──────────────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo -> availlogic.com]   Invoice Scanner         [?] │  <- Topbar
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌─ Intro Banner ──────────────────────────────────────────────────┐ │
│  │  Upload an invoice. Watch AI extract the data.                  │ │
│  │  Hover over any field to see where it was found.                │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  ┌─ Sample Selector ───────────────────────────────────────────────┐ │
│  │  [Invoice A] [Receipt B] [Purchase Order C] [Contract D]       │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  ┌─ Document Viewer (Left) ─────┐  ┌─ Extraction Panel (Right) ──┐ │
│  │                              │  │                              │ │
│  │  ┌────────────────────────┐  │  │  Extracted Data              │ │
│  │  │                        │  │  │  ┌────────────────────────┐ │ │
│  │  │   [Invoice Image]      │  │  │  │ Invoice #: INV-2026-  │ │ │
│  │  │                        │  │  │  │   0847                 │ │ │
│  │  │   ┌─ Bounding Box ──┐  │  │  │  │ Date: 15 July 2026    │ │ │
│  │  │   │ highlighted     │  │  │  │  │ Vendor: Apex Systems  │ │ │
│  │  │   │ when hovering   │  │  │  │  │ Subtotal: GBP 2,450   │ │ │
│  │  │   └─────────────────┘  │  │  │  │ VAT (20%): GBP 490    │ │ │
│  │  │                        │  │  │  │ Total: GBP 2,940      │ │ │
│  │  └────────────────────────┘  │  │  └────────────────────────┘ │ │
│  │                              │  │                              │ │
│  │                              │  │  Line Items                  │ │
│  │                              │  │  ┌────────────────────────┐ │ │
│  │                              │  │  │ 1. Server Maintenance  │ │ │
│  │                              │  │  │    x2 @ GBP 800 each  │ │ │
│  │                              │  │  │ 2. SSL Certificate     │ │ │
│  │                              │  │  │    x1 @ GBP 150       │ │ │
│  │                              │  │  │ ...                    │ │ │
│  │                              │  │  └────────────────────────┘ │ │
│  │                              │  │                              │ │
│  │                              │  │  Validation                  │ │
│  │                              │  │  ┌────────────────────────┐ │ │
│  │                              │  │  │ ✓ Items sum = Subtotal │ │ │
│  │                              │  │  │ ✓ VAT = 20% of Sub    │ │ │
│  │                              │  │  │ ✓ Total = Sub + VAT   │ │ │
│  │                              │  │  └────────────────────────┘ │ │
│  │                              │  │                              │ │
│  │                              │  │  [Export JSON] [Export CSV]  │ │
│  └──────────────────────────────┘  └──────────────────────────────┘ │
│                                                                      │
│  ┌─ Free Text Extraction ──────────────────────────────────────────┐ │
│  │  Paste invoice text here for AI extraction...                    │ │
│  │  [Extract Data]                                                  │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
```

### 3.2 Responsive & Multi-Device Compatibility

The application must seamlessly support desktop, tablet, and mobile browsers:
- **Desktop (>= 1024px)**: Side-by-side split layout (50/50). Bounding boxes triggered via mouse hover over field rows.
- **Tablet (768px - 1023px)**: Side-by-side adaptive layout with touch-friendly spacing and clear field targets.
- **Mobile (< 768px)**: Stacked single-column layout. Document image on top (with pinch/zoom support), extraction results displayed below. Bounding box highlights interact via tap toggles.
- **Cross-Browser Interaction**: Ensure consistent rendering and smooth animations across Chrome, Safari, Firefox, and Edge on both iOS and Android.

### 3.3 Design Details

- **Color Palette**: White (#FFFFFF) background, Slate-50 (#F8FAFC) panels, Blue-700 (#1D4ED8) primary accent, Blue-100 (#DBEAFE) bounding box fill (semi-transparent), Blue-500 (#3B82F6) bounding box border, Emerald-500 (#10B981) for validation passes, Red-500 (#EF4444) for validation failures, Slate-800 (#1E293B) text.
- **Typography**: Inter for UI, JetBrains Mono for extracted values and JSON export.
- **Bounding boxes**: SVG overlays on the document image. Default state: invisible. On hover of corresponding field in the extraction panel: box appears with animated fade-in, semi-transparent blue fill, solid blue border.
- **Extraction fields**: Each field row has a subtle left border in blue when hovered (indicating it's interactive/linked to a bounding box).

---

## 4. Interaction Flow

### 4.1 Initial State

- Sample selector shows 4 document thumbnails as clickable cards.
- Document viewer shows placeholder: "Select a sample document to begin."
- Extraction panel shows placeholder: "Extracted data will appear here."
- Free text extraction section visible below the main area.

### 4.2 Sample Document Flow

1. Visitor clicks a sample document card (e.g. "UK Business Invoice").
2. Document image loads in the viewer.
3. A brief "Analysing document..." loading state appears (1-2 seconds simulated, since data is pre-computed for sample documents).
4. Extraction panel populates with structured data:
   - **Header fields**: Invoice #, Date, Due Date, Vendor Name, Vendor Address, Customer Name.
   - **Line Items**: Table with Description, Quantity, Unit Price, Amount.
   - **Totals**: Subtotal, Tax/VAT, Total.
   - **Validation Results**: Automated checks with pass/fail indicators.
5. Export buttons become active.

> **Note**: For sample documents, the extraction results are **pre-computed and stored as static data**. The "analysis" is a brief simulated delay for UX purposes. This avoids unnecessary API calls for static content.

### 4.3 Bounding Box Interaction

1. Visitor hovers over any extracted field (e.g. "Invoice #: INV-2026-0847").
2. The corresponding bounding box appears on the document image as a semi-transparent blue overlay.
3. On mouse-out, the bounding box fades away.
4. On mobile: tap a field to toggle its bounding box. Tap another field to switch.

### 4.4 Validation Display

For each sample document, display automated validation checks:
- `Line Items Sum === Subtotal` -> Pass/Fail
- `Tax === Tax Rate * Subtotal` -> Pass/Fail
- `Total === Subtotal + Tax` -> Pass/Fail
- `Invoice Date <= Due Date` -> Pass/Fail
- `All required fields present` -> Pass/Fail

Use green checkmarks for passes, red X for failures. For one sample document (Sample D), intentionally include a validation failure to show the system catches errors.

### 4.5 Free Text Extraction (Real AI)

1. Below the main split-pane, there is a text area: "Don't have a document image? Paste your invoice text here and our AI will extract the structured data."
2. Visitor pastes any invoice/receipt text.
3. Clicks "Extract Data".
4. Cloudflare Function sends the text to the LLM for structured extraction.
5. Results appear in a modal or in-place panel below the text area, formatted the same as the sample extraction panel (but without bounding boxes, since there's no image).
6. Export buttons available.

### 4.6 Export Functionality

- **Export JSON**: Downloads a `.json` file with the full structured extraction.
- **Export CSV**: Downloads a `.csv` file with header fields and line items.
- Both generated entirely on the frontend from the extraction data.

### 4.7 Error States

- **Rate limit** (free text only): "You've reached the demo extraction limit. Contact us for a full demonstration."
- **API error**: "Extraction failed. Please try again."
- **Empty text input**: Extract button disabled.

---

## 5. Technical Architecture

### 5.1 Project Structure

```
document-demo/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── components/
│   │   ├── Topbar.tsx
│   │   ├── IntroBanner.tsx
│   │   ├── SampleSelector.tsx      # Document thumbnail cards
│   │   ├── DocumentViewer.tsx      # Image + SVG bounding box overlay
│   │   ├── BoundingBox.tsx         # Individual SVG rect component
│   │   ├── ExtractionPanel.tsx     # Structured data display
│   │   ├── HeaderFields.tsx        # Invoice #, date, vendor, etc.
│   │   ├── LineItemsTable.tsx      # Line items in table format
│   │   ├── TotalsSection.tsx       # Subtotal, tax, total
│   │   ├── ValidationChecks.tsx    # Pass/fail validation display
│   │   ├── ExportButtons.tsx       # JSON + CSV download
│   │   ├── FreeTextExtractor.tsx   # Text input + AI extraction
│   │   └── RateLimitBanner.tsx
│   ├── data/
│   │   ├── sampleDocuments.ts      # Metadata for each sample
│   │   ├── sampleExtractions.ts    # Pre-computed extraction results
│   │   └── sampleBoundingBoxes.ts  # Pre-annotated coordinates
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       ├── api.ts
│       └── exportUtils.ts          # JSON/CSV generation
├── functions/
│   └── api/
│       ├── extract.ts              # LLM text extraction endpoint
│       └── _middleware.ts          # Rate limiting
├── public/
│   ├── samples/
│   │   ├── invoice-a.png           # Sample document images
│   │   ├── receipt-b.png
│   │   ├── purchase-order-c.png
│   │   └── contract-d.png
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── wrangler.toml
```

### 5.2 Sample Document Data Structure

```typescript
interface SampleDocument {
  id: string;
  title: string;
  description: string;
  imagePath: string;        // Path to image in /public/samples/
  imageWidth: number;       // Original image dimensions for coordinate mapping
  imageHeight: number;
}

interface ExtractionResult {
  documentId: string;
  headerFields: {
    fieldName: string;      // e.g. "Invoice Number"
    value: string;          // e.g. "INV-2026-0847"
    confidence: number;     // 0-1
    boundingBox?: BoundingBox;
  }[];
  lineItems: {
    description: string;
    quantity: number;
    unitPrice: number;
    amount: number;
    boundingBox?: BoundingBox;
  }[];
  totals: {
    subtotal: number;
    taxRate: number;
    taxAmount: number;
    total: number;
    boundingBoxes?: { [key: string]: BoundingBox };
  };
  validationResults: ValidationCheck[];
}

interface BoundingBox {
  // Coordinates as percentages (0-100) of image dimensions
  // This makes them responsive regardless of displayed image size
  x: number;      // Left edge %
  y: number;      // Top edge %
  width: number;  // Width %
  height: number; // Height %
}

interface ValidationCheck {
  rule: string;       // e.g. "Line items sum equals subtotal"
  passed: boolean;
  details?: string;   // e.g. "Expected 2450.00, got 2450.00"
}
```

### 5.3 Bounding Box Rendering

The document viewer consists of:
1. An `<img>` element displaying the invoice image, wrapped in a positioned `<div>`.
2. An `<svg>` overlay with `position: absolute; top: 0; left: 0; width: 100%; height: 100%` on top of the image.
3. Each bounding box is an SVG `<rect>` with coordinates calculated as percentages of the container's dimensions.
4. Visibility controlled by a React state: `hoveredField: string | null`.

```tsx
// Simplified bounding box rendering
<svg className="absolute inset-0 w-full h-full pointer-events-none">
  {boundingBoxes
    .filter(bb => bb.fieldId === hoveredField)
    .map(bb => (
      <rect
        key={bb.fieldId}
        x={`${bb.x}%`}
        y={`${bb.y}%`}
        width={`${bb.width}%`}
        height={`${bb.height}%`}
        fill="rgba(59, 130, 246, 0.15)"
        stroke="#3B82F6"
        strokeWidth="2"
        rx="4"
        className="animate-fade-in"
      />
    ))}
</svg>
```

### 5.4 Cloudflare Pages Function: `/api/extract`

Used only for the Free Text Extraction feature.

**Endpoint**: `POST /api/extract`

**Request Body**:
```json
{
  "text": "INVOICE\nInvoice #: INV-2026-0847\nDate: 15 July 2026\n..."
}
```

**Response Body**:
```json
{
  "headerFields": [
    { "fieldName": "Invoice Number", "value": "INV-2026-0847", "confidence": 0.98 },
    { "fieldName": "Invoice Date", "value": "15 July 2026", "confidence": 0.95 },
    { "fieldName": "Vendor", "value": "Apex Systems Ltd", "confidence": 0.92 }
  ],
  "lineItems": [
    { "description": "Server Maintenance", "quantity": 2, "unitPrice": 800, "amount": 1600 },
    { "description": "SSL Certificate Renewal", "quantity": 1, "unitPrice": 150, "amount": 150 }
  ],
  "totals": {
    "subtotal": 2450.00,
    "taxRate": 0.20,
    "taxAmount": 490.00,
    "total": 2940.00
  },
  "validationResults": [
    { "rule": "Line items sum equals subtotal", "passed": true, "details": "2450.00 = 2450.00" },
    { "rule": "Tax calculation correct", "passed": true, "details": "490.00 = 20% of 2450.00" },
    { "rule": "Total equals subtotal plus tax", "passed": true, "details": "2940.00 = 2450.00 + 490.00" }
  ]
}
```

**LLM System Prompt**:
```
You are a document data extraction AI specialising in invoices, receipts, and purchase orders.

Given the text content of a business document, extract all structured data and return it as JSON.

Extract:
1. "headerFields": Array of objects with fieldName, value, confidence (0-1). Common fields: Invoice Number, Invoice Date, Due Date, Vendor Name, Vendor Address, Customer Name, Customer Address, Currency, Payment Terms.

2. "lineItems": Array of objects with description, quantity, unitPrice, amount. If quantity or unit price is not clear, estimate from context.

3. "totals": Object with subtotal, taxRate (as decimal, e.g. 0.20 for 20%), taxAmount, total.

4. "validationResults": Array of validation checks. For each, include rule (description), passed (boolean), details (calculation). Check:
   - Line items sum equals subtotal
   - Tax calculation is correct (taxAmount = taxRate * subtotal)
   - Total equals subtotal plus tax
   - All required fields are present

If a field cannot be found, use null for the value and 0.0 for confidence.
Return ONLY valid JSON.
```

---

## 6. Environment Variables & Cloudflare Infrastructure Configuration

All non-secret environment variables and Cloudflare bindings must be configured in `wrangler.toml`.

### 6.1 `wrangler.toml` Configuration Parameters

- **`[vars]` (Non-secret environment variables)**:
  - `LLM_BASE_URL` (Optional): Endpoint URL for the LLM provider (default: `https://api.anthropic.com/v1/messages`).
  - `LLM_MODEL_NAME` (Optional): LLM model identifier (default: `claude-3-5-sonnet-20241022`).
  - `RATE_LIMIT_MAX` (Optional): Maximum allowed classification/extraction requests per hour per IP.
  - `EMBEDDING_MODEL_NAME` (Optional): Cloudflare Workers AI embedding model name (default: `@cf/baai/bge-small-en-v1.5`).

- **Secrets (Cloudflare UI / `wrangler secret`)**:
  - `LLM_API_KEY`: Secret API key for the LLM provider. Must be configured manually by the user via Cloudflare Dashboard UI or `wrangler secret put LLM_API_KEY`.

- **Cloudflare KV Binding**:
  - `RATE_LIMIT_KV`: KV namespace used for tracking IP rate limits.

- **VectorDB Integration (Cloudflare Vectorize & Workers AI)**:
  - `AI`: Workers AI binding for running vector embedding models.
  - `VECTORIZE_INDEX`: Vectorize index binding (`index_name = "demo-document-vectors"`).

### 6.2 Example `wrangler.toml`

```toml
name = "demo-document"
main = "functions/api/extract.ts"
compatibility_date = "2024-01-01"

[vars]
LLM_BASE_URL = "https://api.anthropic.com/v1/messages"
LLM_MODEL_NAME = "claude-3-5-sonnet-20241022"
RATE_LIMIT_MAX = "15"
EMBEDDING_MODEL_NAME = "@cf/baai/bge-small-en-v1.5"

[[kv_namespaces]]
binding = "RATE_LIMIT_KV"
id = "<YOUR_KV_NAMESPACE_ID>"

[ai]
binding = "AI"

[[vectorize]]
binding = "VECTORIZE_INDEX"
index_name = "demo-document-vectors"
```

---

## 7. Sample Documents

Design 4 sample invoice/receipt images. These should be created as PNG images (approximately 800x1100px) that look like realistic business documents.

### Sample A: UK Business Invoice
- **Vendor**: Apex Systems Ltd (IT services)
- **Fields**: Invoice #INV-2026-0847, Date 15 July 2026, Due 15 Aug 2026
- **Line Items**: Server Maintenance x2 (GBP 800 each), SSL Certificate Renewal x1 (GBP 150), Cloud Hosting x1 (GBP 500), DNS Management x1 (GBP 100)
- **Totals**: Subtotal GBP 2,350, VAT 20% (GBP 470), Total GBP 2,820
- **Validation**: All pass

### Sample B: Retail Receipt
- **Store**: CoffeeBean Express
- **Simple receipt format**: Date, items with prices, subtotal, tax, total, payment method
- **Line Items**: Flat White x2 (GBP 3.50 each), Croissant x1 (GBP 2.80), Sparkling Water x1 (GBP 1.90)
- **Totals**: Subtotal GBP 11.70, VAT (GBP 0), Total GBP 11.70
- **Validation**: All pass (no VAT on food items)

### Sample C: International Purchase Order
- **Vendor**: Shanghai Electronics Co., Ltd (Chinese supplier)
- **Fields**: PO #PO-2026-4521, Date 1 July 2026, Delivery by 1 Sept 2026
- **Line Items**: USB-C Cables (500 units @ USD 1.20), Screen Protectors (1000 units @ USD 0.85), Phone Cases (300 units @ USD 2.50)
- **Currency**: USD
- **Totals**: Subtotal USD 2,200, Shipping USD 350, Total USD 2,550
- **Validation**: All pass

### Sample D: Invoice with Errors
- **Vendor**: Creative Design Studio
- **Fields**: Invoice #CD-0089, Date 10 July 2026
- **Line Items**: Logo Design x1 (GBP 1,200), Brand Guidelines x1 (GBP 800), Social Media Templates x5 (GBP 150 each)
- **Totals**: Subtotal GBP 2,000 **(WRONG - should be 2,750)**, VAT 20% (GBP 400), Total GBP 2,400
- **Validation**: "Line items sum equals subtotal" -> FAIL (expected 2750, found 2000)
- **Purpose**: Demonstrates the system catches calculation errors

---

## 8. Topbar Component

```
┌──────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo]  Invoice Scanner         [availlogic.com →] │
└──────────────────────────────────────────────────────────────┘
```

---

## 9. Main Website Entrance (No Call-To-Action)

As this demo is designed to showcase specific scenario solutions to prospective customers, no Call-To-Action (CTA) elements (such as lead generation forms, consultation booking links, or marketing cards) should be included.

The UI preserves only a clean navigation link in the topbar returning to the main `availlogic.com` website.

---

## 10. Testing Requirements (TDD & E2E Verification)

Development must strictly follow **Test-Driven Development (TDD)** (Write failing tests first -> Implement minimal passing code -> Refactor).

### 10.1 Unit & Integration Tests
- `sampleDocuments.ts`: Verify all sample document metadata, image paths, and initial dimensions.
- `sampleExtractions.ts`: Validate structure, required fields, and line item calculations (`amount === quantity * unitPrice`).
- `sampleBoundingBoxes.ts`: Ensure bounding box coordinates fall within valid `0-100` percentages.
- `exportUtils.ts`: Test JSON and CSV export generators for schema accuracy and string escaping.
- `/api/extract`: Test handling of valid text inputs, malformed requests, missing environment variables, and rate limit responses using `RATE_LIMIT_KV`.

### 10.2 Playwright E2E Tests
All E2E scenarios must use **Playwright** to simulate user operations across different browser viewports and verify expected site behavior:
- **Multi-Device Viewport Testing**: Run tests against Desktop (1280x800), Tablet (768x1024), and Mobile (375x667) screen configurations.
- **Sample Selection Flow**: Click sample cards, verify invoice image display and animated extraction panel population.
- **Bounding Box Highlights**:
  - *Desktop*: Hover over field rows to verify corresponding SVG bounding box appears on the document viewer.
  - *Mobile*: Tap field rows to verify tap-toggle bounding box behavior.
- **Validation Checks**: Verify pass/fail checkmarks display, including intentionally failed validation check on Sample D.
- **Free Text Extraction**: Enter test invoice text, trigger extraction, and assert extracted data modal/panel structure.
- **Exporting**: Click JSON and CSV export buttons and verify downloaded file payloads.
- **Navigation**: Verify clicking logo/topbar link navigates back to `availlogic.com`.

---

## 11. Deployment

1. Create Cloudflare Pages project.
2. Set custom domain: `document.availlogic.com`.
3. Add DNS CNAME record.
4. Set environment variables.
5. Bind KV namespace for rate limiting.
6. Deploy via `git push`.

**Build Command**: `npm run build`
**Build Output Directory**: `dist`
**Node.js Version**: 20.x

---

## 12. Sample Invoice Image Creation

The sample invoice images should be created as HTML-rendered documents, then screenshotted to PNG. This ensures they look realistic and professional. Each image should:

- Have a clean, professional layout typical of that document type.
- Include realistic but fictional company names, addresses, and details.
- Be high-resolution enough for clear bounding box overlay (minimum 800x1100px).
- Use standard document formatting (headers, tables, footer totals).

The bounding box coordinates for each field should be manually annotated after the images are created, recording the (x%, y%, width%, height%) for each extractable field.
