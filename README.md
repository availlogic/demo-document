# Invoice Scanner Demo (`document.availlogic.com`)

Interactive Intelligent Document Processing (IDP) and Document AI showcase built for AvailLogic, featuring bidirectional visual verification ("X-Ray Vision" SVG bounding box overlays), automated mathematical compliance checks, and a live edge-rate-limited free-text AI sandbox.

---

## Project Background

Enterprise accounts payable and procurement teams spend thousands of hours transcribing semi-structured invoices, receipts, and purchase orders into ERP systems. Traditional template-based OCR systems break when vendor layouts change, while opaque AI extractions create trust deficits among financial controllers.

The **Invoice Scanner Demo** (`document.availlogic.com`) solves this by providing:
1. **Explainable Visual AI ("X-Ray Vision")**: Interactive bidirectional hover/tap synchronization between extracted JSON data fields and responsive SVG bounding box overlays on source document images.
2. **Automated Compliance Auditing**: Instant pass/fail math checks (Line Items Sum vs Subtotal, Tax Rate Calculation, Subtotal + Tax vs Total, Date Sequence) with explicit variance reporting (demonstrated in Sample D).
3. **Hybrid Edge Architecture & Multi-Modal Sandbox**: Instant pre-computed static sample loading paired with a rate-limited Cloudflare Pages Function proxying MiniMax M3 / Anthropic Claude for unstructured free-text extractions and single-image invoice OCR extractions.

---

## Architecture Overview

```
                                  [ User Browser Client ]
                                             │
                       ┌─────────────────────┴─────────────────────┐
                       │                                           │
         (Static Sample Selection &                        (Dual-Mode AI Extraction:
          Bounding Box Hover/Tap)                          Image Upload or Free-Text)
                       │                                           │
                       ▼                                           ▼
          ┌───────────────────────────┐               ┌───────────────────────────┐
          │   React Single Page App   │               │ React Dual-Mode Sandbox   │
          │   (Cloudflare Pages CDN)  │               │ (LocalStorage Image Cache)│
          └────────────┬──────────────┘               └────────────┬──────────────┘
                       │                                           │
                       │ Pre-computed                              │ POST /api/extract
                       │ Extraction Payload &                      │ Payload: { text } or { image, mediaType }
                       │ Normalized Bounding Boxes                 │
                       ▼                                           ▼
          ┌───────────────────────────┐               ┌───────────────────────────┐
          │ Local Data Modules        │               │ Cloudflare Pages Function │
          │ - sampleDocuments.ts      │               │ (functions/api/extract.ts)│
          │ - sampleExtractions.ts    │               └────────────┬──────────────┘
          │ - sampleBoundingBoxes.ts  │                            │
          └───────────────────────────┘             ┌──────────────┴──────────────┐
                                                    │                             │
                                            (Check Rate Limit)             (Proxy Request)
                                                    │                             │
                                                    ▼                             ▼
                                      ┌──────────────────────────┐  ┌──────────────────────────┐
                                      │ Cloudflare KV Namespace  │  │ MiniMax M3 Vision /      │
                                      │ (RATE_LIMIT_KV)          │  │ Anthropic Claude API     │
                                      └──────────────────────────┘  └──────────────────────────┘
```

### Core Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Vite
- **Edge Backend**: Cloudflare Pages Functions (Node.js 20.x runtime compatible)
- **Rate Limiting**: Cloudflare KV (`RATE_LIMIT_KV` namespace, sliding window log rate limit per IP)
- **Vector Search & AI Vision**: Cloudflare Vectorize (`demo-document-vectors`), MiniMax M3 Vision & Anthropic Claude 3.5 Sonnet
- **Test Frameworks**: Vitest (Unit/Integration), Playwright (E2E Multi-Device)

---

## Design Principles

1. **Documentation as Single Source of Truth (SSOT)**: All application logic, field schemas, UI interactions, and test cases strictly align with specifications in `docs/`.
2. **Normalized Percentage Bounding Engine**: Bounding boxes are rendered as relative percentage coordinates ($x\%, y\%, \text{width}\%, \text{height}\%$) within an SVG container pinned over the source image, guaranteeing responsive alignment across all viewports.
3. **Stateless Privacy First**: Zero server-side persistence of extracted financial data or user text entries. Exports are generated client-side as `.json` and `.csv` blobs.

---

## Setup & Dependency Instructions

### Requirements
- Node.js `>= 18.0.0`
- npm `>= 9.0.0`

### Installation
```bash
# Clone repository
git clone https://github.com/availlogic/demo-document.git
cd demo-document

# Install dependencies
npm install
```

---

## Local Development & Build

### Running Dev Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Building for Production
```bash
npm run build
```
Generates production assets in `dist/`.

### Checking Type Integrity
```bash
npm run check
```

---

## Testing Instructions

The codebase strictly enforces Test-Driven Development (TDD) with 100% passing test suites.

### Running Unit & Integration Tests (Vitest)
```bash
npm test
```

### Running End-to-End Browser Scenarios (Playwright)
```bash
# Install browsers if needed
npx playwright install

# Run E2E tests across Desktop and Mobile viewports
npm run test:e2e
```

---

## Deployment Instructions

### Cloudflare Pages Deployment
1. Log into Cloudflare Dashboard and link the repository.
2. Build Settings:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Environment Variables:
   - `LLM_API_KEY`: Secrets key for LLM extractions (e.g. Anthropic or MiniMax).
4. Bindings:
   - KV Namespace: `RATE_LIMIT_KV`
   - Vectorize Index: `demo-document-vectors`

### Cloudflare Pages Routing Configuration (`_routes.json`)
The project includes `public/_routes.json` which is automatically copied to `dist/_routes.json` during build. This configuration ensures:
- Only `/api/*` endpoint requests trigger Cloudflare Pages Functions (`functions/api/extract.ts`).
- All static assets (`/assets/*`, `/*.*`) are excluded from functions invocation and served directly via Cloudflare CDN edge nodes with optimal MIME types.

Alternatively, deploy using Wrangler CLI:
```bash
npx wrangler pages deploy dist --project-name=document-availlogic-demo
```

---

## Usage Examples

### 1. Interactive Sample Selection & X-Ray Vision
- Click any sample card (e.g., **UK Business Invoice**, **Retail Receipt**, **International PO**, or **Invoice with Errors**).
- Hover over any key-value field or line item in the right-hand panel.
- Observe the semi-transparent SVG bounding box highlight the field location on the document image.

### 2. Math Error Auditing
- Click **Sample D: Invoice with Errors**.
- Observe the Red Fail badge under **Validation & Compliance Audit**.
- Read the variance explanation: `"Expected 2,750.00, found 2,000.00"`.

### 3. Client-Side Data Export
- Click **Export JSON** to download raw indented structured metadata.
- Click **Export CSV** to download formatted CSV spreadsheet records.
