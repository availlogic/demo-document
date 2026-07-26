# Technical Architecture Document: Invoice Scanner Demo

- **Application Title**: Invoice Scanner Demo
- **Subdomain**: `document.availlogic.com`
- **Product Category**: Intelligent Document Processing (IDP) / Document AI Showcase
- **Version**: 1.0.0
- **Status**: Implementation-Ready Architectural Specification

---

## 1. System Overview & Architecture Goals

The **Invoice Scanner Demo** (`document.availlogic.com`) is a high-performance, web-based demonstration platform designed to showcase AvailLogic's AI-driven Intelligent Document Processing (IDP) engine.

### 1.1 Core Architecture Objectives
- **Explainable Visual AI ("X-Ray Vision")**: Provide interactive bidirectional synchronization between extracted financial data fields and responsive SVG bounding box overlays on source document images.
- **Automated Financial Validation**: Compute real-time mathematical check rules (Line Items Sum vs Subtotal, Tax Rate %, Subtotal + Tax vs Total, Date sequence) with pass/fail visual status indicators.
- **Hybrid Extraction Execution**:
  - *Static Pre-computed Path*: Instant serving of pre-annotated sample documents with simulated 1.2s processing delay for UX realism, eliminating unnecessary LLM API costs.
  - *Dynamic Live AI Path*: Serverless edge function (`POST /api/extract`) executing Anthropic Claude 3.5 Sonnet for unstructured free-text extraction.
- **Serverless & Edge Infrastructure**: Zero-server deployment hosted on Cloudflare Pages with rate-limiting protection via Cloudflare KV (`RATE_LIMIT_KV`).
- **Client-Side Privacy & Export**: Zero server-side persistence of extracted data or user text, supporting direct client-side CSV and JSON exports.

---

## 2. Technology Stack & Framework Selection

| Layer | Technology | Version / Specification | Rationale & Selection Criteria |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React | `^18.3.1` | Component-based UI with efficient state re-renders for hover/tap bounding box updates. |
| **Build Tooling** | Vite | `^5.4.0` | Fast dev server, instant HMR, optimized production bundler. |
| **Language & Type System**| TypeScript | `^5.5.0` | Strict static typing for data extraction models, bounding box tuples, and API contracts. |
| **Styling & Design System** | Tailwind CSS | `^3.4.0` | Utility-first CSS supporting strict Light Mode financial palette tokens. |
| **Typography System** | Google Fonts | Inter & JetBrains Mono | Inter for crisp UI readability; JetBrains Mono for monetary values and JSON pre-views. |
| **Edge Serverless Backend** | Cloudflare Pages Functions | Node.js 20.x Compatible | Low-latency edge execution without cold starts for the LLM extraction proxy. |
| **Edge Rate Limiting** | Cloudflare KV | `RATE_LIMIT_KV` | Sliding window log IP-based request tracking (`rate:{IP}`). |
| **Vector & AI Services** | Cloudflare Workers AI & Vectorize | `@cf/baai/bge-small-en-v1.5` / `demo-document-vectors` | Vector embedding & semantic indexing support for AI Document retrieval services. |
| **LLM Provider** | Anthropic Claude API | `claude-3-5-sonnet-20241022` | High-precision zero-shot structured JSON extraction from unstructured text. |
| **Unit & Integration Test**| Vitest & Testing Library | `^2.0.0` | Fast unit/integration runner matching Vite setup. |
| **End-to-End Testing** | Playwright | `^1.46.0` | Multi-device browser automation for Desktop, Tablet, and Mobile viewport testing. |

---

## 3. High-Level System Architecture

```
                                  [ User Browser Client ]
                                             │
                       ┌─────────────────────┴─────────────────────┐
                       │                                           │
         (Static Sample Selection &                        (Free Text AI
          Bounding Box Hover/Tap)                          Extraction Request)
                       │                                           │
                       ▼                                           ▼
          ┌───────────────────────────┐               ┌───────────────────────────┐
          │   React Single Page App   │               │   React Single Page App   │
          │   (Cloudflare Pages CDN)  │               │   (Free Text Component)   │
          └────────────┬──────────────┘               └────────────┬──────────────┘
                       │                                           │
                       │ Pre-computed                              │ POST /api/extract
                       │ Extraction Payload &                      │ Payload: { text }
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
                                      │ Cloudflare KV Namespace  │  │ Anthropic Claude API     │
                                      │ (RATE_LIMIT_KV)          │  │ (claude-3-5-sonnet)     │
                                      └──────────────────────────┘  └──────────────────────────┘
```

---

## 4. Module Decomposition & Component Responsibilities

The application follows a modular, decoupled architecture organized into distinct single-responsibility modules:

```
src/
├── components/
│   ├── Topbar.tsx               # Header with AvailLogic branding, title, and link
│   ├── IntroBanner.tsx          # Value proposition hero banner
│   ├── SampleSelector.tsx       # Document thumbnail cards selector (Samples A, B, C, D)
│   ├── DocumentViewer.tsx       # Document image container + SVG bounding box overlay
│   ├── BoundingBox.tsx          # Absolute SVG rectangle highlight element
│   ├── ExtractionPanel.tsx      # Main panel wrapper for data display & export
│   ├── HeaderFields.tsx         # Metadata key-value list with confidence scores
│   ├── LineItemsTable.tsx       # Tabular representation of itemized invoice rows
│   ├── TotalsSection.tsx        # Subtotal, tax rate, tax amount, and grand total
│   ├── ValidationChecks.tsx     # Automated rule engine results with pass/fail badges
│   ├── ExportButtons.tsx        # Single-click client-side JSON & CSV export utilities
│   ├── FreeTextExtractor.tsx    # Live AI free-text input sandbox with extraction display
│   └── RateLimitBanner.tsx      # Notification banner for HTTP 429 rate limit errors
├── data/
│   ├── sampleDocuments.ts       # Sample metadata (id, title, image dimensions, path)
│   ├── sampleExtractions.ts     # Pre-computed extraction JSON data for samples A-D
│   └── sampleBoundingBoxes.ts   # Normalized percentage bounding box coordinates (x%, y%, w%, h%)
├── types/
│   └── index.ts                 # Central TypeScript interfaces & type definitions
├── utils/
│   ├── api.ts                   # Client HTTP fetch wrapper for /api/extract
│   ├── validationEngine.ts      # Client mathematical verification rules calculator
│   └── exportUtils.ts           # Blob generators for CSV and JSON file downloads
├── App.tsx                      # Root orchestration & global state container
├── main.tsx                     # React application entry point
└── index.css                    # Design system tokens and Tailwind CSS rules
```

### 4.1 Module Responsibility Matrix

| Module | Core Responsibility | Input Dependencies | Output / State Produced |
| :--- | :--- | :--- | :--- |
| **`SampleSelector`** | Render document sample cards; manage active selection. | `sampleDocuments` list | `selectedSampleId` |
| **`DocumentViewer`** | Render image and SVG overlay; map responsive bounding boxes. | `imagePath`, `boundingBoxes`, `hoveredFieldId` | Mouse hover / Mobile tap events |
| **`ExtractionPanel`** | Coordinate display of extracted fields and validation checks. | `ExtractionResult` | Triggered field hover ID |
| **`ValidationEngine`** | Execute mathematical audit checks (Rules 1–5). | Header fields, line items, totals | `ValidationCheck[]` |
| **`FreeTextExtractor`** | Capture raw text input; invoke edge extraction API. | User input string | `POST /api/extract` payload |
| **`ExportUtils`** | Generate and trigger browser file downloads. | `ExtractionResult` | `.json` / `.csv` Blob download |
| **`Edge Extraction Function`**| Rate limit IP requests; invoke Anthropic LLM API. | `POST /api/extract` request | Structured `ExtractionResult` JSON |

---

## 5. Visual Bounding Box Coordinate System & SVG Engine

To prevent coordinate drift when images resize across desktop, tablet, and mobile viewports, all bounding boxes are defined using **normalized percentages (`0%–100%`)** relative to the original source image dimensions.

### 5.1 Percentage Coordinate Mapping
Given an original image of width $W_{orig}$ and height $H_{orig}$, and a feature detected at pixel box $(X_{px}, Y_{px}, W_{px}, H_{px})$:

$$x\% = \left( \frac{X_{px}}{W_{orig}} \right) \times 100$$

$$y\% = \left( \frac{Y_{px}}{H_{orig}} \right) \times 100$$

$$\text{width}\% = \left( \frac{W_{px}}{W_{orig}} \right) \times 100$$

$$\text{height}\% = \left( \frac{H_{px}}{H_{orig}} \right) \times 100$$

### 5.2 Responsive SVG Overlay Layering

The `DocumentViewer` renders an absolute SVG container pinned directly over the document `<img>` element:

```tsx
<div className="relative inline-block w-full max-w-2xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
  <img 
    src={currentSample.imagePath} 
    alt={currentSample.title}
    className="h-auto w-full object-contain"
  />
  <svg 
    className="absolute inset-0 h-full w-full pointer-events-none"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
  >
    {activeBoundingBoxes.map((bb) => (
      <rect
        key={bb.fieldId}
        x={`${bb.x}%`}
        y={`${bb.y}%`}
        width={`${bb.width}%`}
        height={`${bb.height}%`}
        fill="rgba(59, 130, 246, 0.15)"
        stroke="#3B82F6"
        strokeWidth="0.5"
        rx="0.5"
        className="transition-all duration-150 ease-in-out"
      />
    ))}
  </svg>
</div>
```

---

## 6. Automated Validation Engine Architecture

The validation engine operates deterministically on both static pre-computed sample data and live free-text extractions.

### 6.1 Audit Rules
1. **Rule 1: Line Items Sum**:
   $$\sum_{i=1}^{N} \text{LineAmount}_i \stackrel{?}{=} \text{Subtotal}$$
2. **Rule 2: Tax Rate Verification**:
   $$\text{Subtotal} \times \text{TaxRate} \stackrel{?}{=} \text{TaxAmount}$$
3. **Rule 3: Grand Total Verification**:
   $$\text{Subtotal} + \text{TaxAmount} \stackrel{?}{=} \text{GrandTotal}$$
4. **Rule 4: Date Sequence Sanity**:
   $$\text{InvoiceDate} \le \text{DueDate}$$
5. **Rule 5: Mandatory Fields Completeness**:
   $$\{\text{Invoice \#}, \text{Date}, \text{Vendor}, \text{Total}\} \neq \text{null}$$

### 6.2 Variance Detail Reporting (Sample D Case)
When a calculation check fails (as deliberately introduced in **Sample D: Invoice with Errors**), the validation engine computes the exact variance delta:

$$\text{Variance} = |\text{CalculatedSum} - \text{ReportedSubtotal}|$$

Output detail string format: `"Expected 2,750.00, found 2,000.00 (Variance: 750.00)"`.

---

## 7. Security, Privacy & Edge Infrastructure

### 7.1 Security Architecture
- **Stateless Processing**: Zero backend storage of user-pasted text inputs or extracted JSON metadata.
- **Secret Binding**: `LLM_API_KEY` is maintained strictly within Cloudflare Pages secret environment variables. It is never bundled into client-side JavaScript or committed to git.
- **IP Rate Limiting**: The `_middleware.ts` interceptor uses Cloudflare KV (`RATE_LIMIT_KV`) with a Sliding Window Log (timestamp array) to enforce an IP limit (configurable via `RATE_LIMIT_MAX`, default 10 req/hr).

### 7.2 Cloudflare Infrastructure Setup (`wrangler.toml`)
```toml
name = "demo-document"
pages_build_output_dir = "dist"
compatibility_date = "2024-01-01"

[vars]
LLM_BASE_URL = "https://api.minimaxi.com/anthropic/v1/messages"
LLM_MODEL_NAME = "MiniMax-M3"
RATE_LIMIT_MAX = "10"
EMBEDDING_MODEL_NAME = "@cf/baai/bge-small-en-v1.5"

[[kv_namespaces]]
binding = "RATE_LIMIT_KV"
id = "<CLOUDFLARE_KV_NAMESPACE_ID>"

[ai]
binding = "AI"

[[vectorize]]
binding = "VECTORIZE_INDEX"
index_name = "demo-document-vectors"
```

---

## 8. Multi-Device Responsive Design Strategy

| Viewport Category | Screen Width | Layout Configuration | Bounding Box Trigger | Touch Features |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop** | $\ge 1024\text{px}$ | 50/50 Side-by-Side Split | Mouse `mouseenter` / `mouseleave` | N/A |
| **Tablet** | $768\text{px} - 1023\text{px}$ | Adaptive Split with touch padding | Hover or Tap row toggle | Tap highlight toggle |
| **Mobile** | $< 768\text{px}$ | Single-Column Stacked (Viewer on top, Panel below) | Single-tap row toggle | Pinch-to-zoom on image wrapper |

---

## 9. Reliability, Observability & Error Handling

1. **Simulated UX Latency for Pre-computed Samples**: A 1.2s delay simulates AI execution to maintain realistic user expectations while serving pre-computed data instant-fast.
2. **LLM Error Fallback**: If the Anthropic API fails or returns invalid JSON, the frontend presents a user-friendly error banner (`"Extraction failed. Please try again."`).
3. **Rate Limit Handling**: Returns HTTP status `429` with a clear explanation: `"You've reached the demo extraction limit (15 reqs/hr). Please try again later."`
