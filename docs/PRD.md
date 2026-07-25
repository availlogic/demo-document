# Product Requirements Document (PRD): Invoice Scanner Demo

- **Project Title**: Invoice Scanner Demo (`document.availlogic.com`)
- **Subdomain**: `document.availlogic.com`
- **Product Category**: Intelligent Document Processing (IDP) / Document AI Showcase
- **Target Audience**: Finance Managers, Accounting Leads, AP Teams, Procurement Officers, Enterprise Evaluators
- **Version**: 1.0.0
- **Status**: Approved & Implementation-Ready

---

## 1. Executive Summary

The **Invoice Scanner Demo** is an interactive, web-based demonstration designed to showcase AvailLogic's AI-powered Intelligent Document Processing (IDP) capabilities. By allowing users to interact with pre-loaded sample financial documents (invoices, receipts, purchase orders) and a live free-text AI sandbox, the application demonstrates automated data extraction, bidirectional visual verification ("X-Ray Vision" via SVG bounding box overlays), and real-time mathematical validation rules.

The application addresses the enterprise "Black Box" trust gap in AI document extraction by making data origin visible, auditable, and verifiable on the source document image. Operating under a strict Light Mode aesthetic tailored for financial workflows, the application is deployed on Cloudflare Pages with edge serverless functions and rate-limited LLM integration.

---

## 2. Background

Financial operations across enterprises and SMBs process high volumes of semi-structured documents daily. Historically, organizations relied on template-based Optical Character Recognition (OCR) systems that required constant maintenance and broke whenever vendor formatting changed. 

The advent of Large Language Models (LLMs) and Vision-Language Models (VLMs) enables zero-shot semantic understanding across arbitrary global document formats. However, accounts payable leads and financial controllers remain hesitant to adopt AI automation without visible proof of extraction source data. The Invoice Scanner Demo provides a frictionless, zero-setup platform at `document.availlogic.com` to validate AvailLogic's Document AI accuracy, explainability, and mathematical audit capabilities to prospective enterprise clients.

---

## 3. Problem Statement

1. **Time-Consuming Manual Data Entry**: Accounts payable personnel spend 5 to 10 minutes per document manually transcribing header metadata, line items, and totals into accounting/ERP software.
2. **High Error Rates**: Manual data entry exhibits an error rate of 1% to 3.5%, causing transposed numbers, payment disputes, tax miscalculations, and duplicate disbursements.
3. **Opaque "Black Box" AI**: Enterprise decision-makers distrust automated extractions when system outputs lack spatial provenance or visual verification against original source PDFs/images.
4. **Layout Volatility**: Global suppliers frequently modify invoice formats, column positions, and header locations, rendering traditional template OCR rules obsolete.

---

## 4. Product Vision Alignment

The product aligns with AvailLogic's core strategy to:
- Establish technical leadership in Document AI and automated workflow intelligence.
- Demonstrate immediate value within 5 seconds of visitor interaction.
- Provide explainable AI UX by pairing extracted structured JSON data with responsive SVG bounding box overlays.
- Control serverless operational costs by using static pre-computed sample extractions while offering a bounded, rate-limited live text sandbox.
- Uphold data privacy through client-side export features and zero persistent retention of user text inputs.

---

## 5. Goals

- **Demonstrate High-Precision Extraction**: Accurately extract header metadata, line items, currency symbols, tax rates, and totals across diverse business document types.
- **Provide X-Ray Visual Transparency**: Interactively synchronize extraction panel field hover/tap events with semi-transparent SVG bounding box overlays on source document images.
- **Automate Math & Compliance Auditing**: Perform real-time validation checks (Line Item Sum vs Subtotal, Tax Rate Calculation, Subtotal + Tax vs Total, Date sequence) with pass/fail visual badges.
- **Deliver Error Detection Capabilities**: Demonstrate automated exception handling via Sample D, which intentionally includes a vendor calculation error.
- **Enable Live AI Extraction**: Provide a free-text sandbox using Cloudflare Pages Functions and Anthropic Claude 3.5 Sonnet for live unstructured text processing.
- **Support Single-Click Data Export**: Offer client-side CSV and JSON export capabilities for extracted structured data.
- **Provide Multi-Device Responsiveness**: Maintain optimal layout across Desktop (50/50 split), Tablet (adaptive split), and Mobile (stacked column with pinch/zoom).

---

## 6. Non-goals

- **User Authentication or Cloud Storage**: No user sign-up, login, account state, or persistent document history.
- **Custom Image/PDF File Uploads (Phase 1)**: Uploading and parsing arbitrary user image/PDF files on the edge backend is out of scope for Phase 1 (live extraction is limited to text input). *Note: Custom image upload is slated as a high-priority feature for Phase 2.*
- **Multi-Page Invoices**: Processing multi-page invoices with page-indexed bounding box arrays is out of scope for Phase 1 (single-page documents only).
- **Direct ERP / Accounting Integrations**: Direct API push connectors to Xero, QuickBooks, SAP, or NetSuite are explicitly out of scope for Phase 1.
- **Lead Capture & Marketing CTAs**: No marketing popups, lead capture forms, consultation calendars, or sales CTAs on the demo site.
- **Full SaaS Multi-Tenant Platform**: The demo is a technical showcase, not a multi-tenant SaaS application.

---

## 7. Target Users

- **Accounts Payable (AP) Teams & Bookkeepers**: High-volume invoice processors needing line-item accuracy, fast validation, and visual audit tools.
- **Finance Managers, Accounting Leads & CFOs**: Stakeholders responsible for financial controls, tax compliance, and payment accuracy.
- **Procurement & Supply Chain Officers**: Operations leads managing multi-currency international purchase orders and vendor line items.
- **Enterprise Evaluation Stakeholders & Technical Buyers**: Decision-makers evaluating AvailLogic Document AI for enterprise adoption.

---

## 8. Personas

### Persona 1: Sarah Jenkins – Accounts Payable Lead
- **Role**: Manages AP workflow processing 800+ invoices monthly.
- **Pain Point**: Spends hours manually cross-checking line item totals against supplier PDFs.
- **Goal**: Instantly verify field origins via hover bounding box overlays and export verified data to CSV.

### Persona 2: Marcus Vance – Finance Director
- **Role**: Oversees accounting compliance and corporate financial integrity.
- **Pain Point**: Payment errors caused by undetected vendor invoice calculation mistakes.
- **Goal**: Ensure automated mathematical checks flag discrepancies (e.g. Sample D) before payment approval.

### Persona 3: David Chen – Supply Chain Manager
- **Role**: Handles international procurement purchase orders across multiple currencies (USD, GBP, EUR).
- **Pain Point**: Non-standard line item formats and international address structures.
- **Goal**: Seamlessly extract complex line item tables and header metadata regardless of regional layout.

### Persona 4: Elena Rostova – Enterprise Systems Evaluator
- **Role**: VP of IT evaluating AI vendors for corporate ERP integration.
- **Pain Point**: Skeptical of AI marketing claims without hands-on verification.
- **Goal**: Test live extraction in the free-text sandbox and review structured JSON schema outputs.

---

## 9. User Journeys

### Journey 1: Sample Document Selection & X-Ray Bounding Box Exploration
1. User lands on `document.availlogic.com`.
2. User selects a document sample card (e.g., "UK Business Invoice").
3. Viewer loads document image with a brief 1–2s simulated loading state ("Analysing document...").
4. Extraction panel populates with header fields, line items table, financial totals, and validation check badges.
5. User hovers mouse over "Invoice #: INV-2026-0847" in the extraction panel.
6. Responsive SVG bounding box overlay smoothly fades in over the invoice number on the document image viewer.
7. User moves mouse away; bounding box smoothly fades out.

### Journey 2: Math Error Auditing (Sample D)
1. User clicks "Sample D: Invoice with Errors".
2. Document image loads and extraction panel populates.
3. User navigates to the "Validation Checks" card in the extraction panel.
4. User observes an Emerald Pass badge for "Tax Calculation Correct", but a Red Fail badge for "Line Items Sum Equals Subtotal".
5. Details text displays: `"Expected 2,750.00, found 2,000.00"`.
6. User immediately recognizes how the Document AI automatically flags vendor calculation errors for human review.

### Journey 3: Live Free-Text AI Extraction Sandbox
1. User scrolls to the "Free Text AI Extraction" section below the main view.
2. User pastes unformatted invoice text into the text area.
3. User clicks "Extract Data".
4. Loading spinner displays while frontend invokes `POST /api/extract`.
5. Cloudflare Pages Function processes request via Anthropic Claude 3.5 Sonnet LLM.
6. Structured extraction results display in-place with header fields, line item table, totals, and validation checks.

### Journey 4: Data Export
1. User inspects extracted document data.
2. User clicks "Export JSON". A `.json` file containing full structured metadata downloads instantly.
3. User clicks "Export CSV". A formatted `.csv` file containing header metadata and itemized rows downloads instantly.

---

## 10. User Stories

- **US-1**: As an AP processor, I want to click sample document cards so that I can see how AI handles different invoice formats (UK Invoice, Receipt, International PO, Error Invoice).
- **US-2**: As a user, I want to hover over (or tap on mobile) any extracted field in the data panel so that a bounding box highlights its exact position on the source document image.
- **US-3**: As a finance manager, I want the system to automatically compute subtotal, tax, and date checks so that I can immediately spot math errors on vendor documents.
- **US-4**: As an evaluator, I want to paste raw invoice text into an interactive sandbox so that I can test real-time LLM extraction with my own text data.
- **US-5**: As a bookkeeper, I want to download extracted document data as JSON or CSV so that I can ingest it into downstream spreadsheet or database tools.
- **US-6**: As a mobile user, I want a stacked viewport layout with pinch-and-zoom document viewer and tap-toggle bounding box interaction so that I can evaluate the demo on smartphones.
- **US-7**: As a system admin, I want free-text extraction requests to be rate limited per IP address so that LLM API infrastructure costs remain protected from abuse.

---

## 11. Functional Requirements

### FR-1: Topbar Navigation & Header
- **FR-1.1**: Display AvailLogic logo with active link pointing to `https://availlogic.com`.
- **FR-1.2**: Display application title "Invoice Scanner" with subtitle "Document AI Extraction Showcase".
- **FR-1.3**: Clean navigation bar with zero sales popups, lead forms, or marketing CTAs.

### FR-2: Hero Intro Banner
- **FR-2.1**: Display a concise introduction explaining core value: "Select a sample document to analyze data extractions. Hover over any field to view its location on the document image."

### FR-3: Sample Document Library Selector
- **FR-3.1**: Display 4 clickable document sample cards:
  - **Sample A**: UK Business Invoice (Apex Systems Ltd) – 100% Validation Pass.
  - **Sample B**: Retail Receipt (CoffeeBean Express) – 100% Validation Pass.
  - **Sample C**: International Purchase Order (Shanghai Electronics Co., Ltd) – 100% Validation Pass.
  - **Sample D**: Invoice with Errors (Creative Design Studio) – Intentional Subtotal Sum Validation Failure.
- **FR-3.2**: Provide visual active state indicators for the currently selected sample card.

### FR-4: Document Viewer & SVG Bounding Box Engine
- **FR-4.1**: Display high-resolution document image in container wrapper.
- **FR-4.2**: Render absolute-positioned SVG overlay directly over document image wrapper.
- **FR-4.3**: Represent all bounding box coordinates as normalized percentages (`x%`, `y%`, `width%`, `height%`) relative to original image dimensions to maintain precision across display scale.
- **FR-4.4**: Bounding box visual styling: semi-transparent blue fill (`rgba(59, 130, 246, 0.15)`), solid blue border (`#3B82F6`, `2px`), rounded corners (`rx=4`), and CSS fade-in transition (`150ms`).
- **FR-4.5**: Desktop interaction: hover over field row in extraction panel highlights corresponding SVG bounding box rectangle.
- **FR-4.6**: Mobile interaction: tap field row in extraction panel toggles SVG bounding box highlight. Tap another field switches active bounding box.

### FR-5: Extraction Panel & Data Display
- **FR-5.1**: **Header Fields Component**: Render key-value pairs (Invoice #, Invoice Date, Due Date, Vendor Name, Vendor Address, Customer Name, Currency, Payment Terms) with confidence scores.
- **FR-5.2**: **Line Items Table Component**: Render structured table displaying Description, Quantity, Unit Price, and Line Amount.
- **FR-5.3**: **Financial Totals Component**: Render Subtotal, Tax Rate %, Tax Amount, and Grand Total.
- **FR-5.4**: **Validation Checks Component**: Display 5 automated checks with Emerald Pass checkmarks (`✓`) or Red Fail icons (`✕`) and calculation details.

### FR-6: Automated Validation Engine
- **FR-6.1**: Compute Rule 1: `Line Items Sum === Subtotal`.
- **FR-6.2**: Compute Rule 2: `Tax Amount === Tax Rate * Subtotal`.
- **FR-6.3**: Compute Rule 3: `Grand Total === Subtotal + Tax Amount`.
- **FR-6.4**: Compute Rule 4: `Invoice Date <= Due Date`.
- **FR-6.5**: Compute Rule 5: `All Required Fields Present`.
- **FR-6.6**: Report exact variance figures in detail strings when a rule evaluation fails (e.g. Sample D).

### FR-7: Free-Text AI Extraction Sandbox
- **FR-7.1**: Render multi-line text input area with placeholder text and "Extract Data" action button.
- **FR-7.2**: Frontend issues `POST /api/extract` request with payload `{ "text": string }`.
- **FR-7.3**: Cloudflare Pages Function invokes Anthropic Claude 3.5 Sonnet with structured system prompt requiring JSON return schema matching `ExtractionResult`.
- **FR-7.4**: Display loading spinner during API flight. Render structured extraction output in panel upon completion.
- **FR-7.5**: Handle rate-limit status `429` by displaying user-friendly notification banner: `"You've reached the demo extraction limit (15 reqs/hr). Please try again later."`

### FR-8: Data Export Utilities
- **FR-8.1**: **Export JSON**: Generate downloadable `.json` file formatted with 2-space indentation containing complete extraction payload.
- **FR-8.2**: **Export CSV**: Generate downloadable `.csv` file with escaped CSV headers (Document ID, Vendor, Invoice Date, Field Name, Field Value) and Line Item rows.
- **FR-8.3**: Execute all file creation and blob downloading entirely on client-side.

---

## 12. Non-functional Requirements

### NFR-1: Performance & UX Responsiveness
- **NFR-1.1**: Sample document selection & hover bounding box interaction response under `100ms`.
- **NFR-1.2**: Simulated analysis delay of `1.2s` for pre-computed sample documents to provide realistic visual feedback without unnecessary API cost.
- **NFR-1.3**: Free-text LLM extraction API response time under `3.5s` on Cloudflare Pages Functions.

### NFR-2: Viewport & Layout Adaptability
- **NFR-2.1**: **Desktop Viewport (`>= 1024px`)**: Side-by-side 50/50 split layout. Viewer on left, Extraction Panel on right. Mouse hover bounding box triggers.
- **NFR-2.2**: **Tablet Viewport (`768px - 1023px`)**: Adaptive side-by-side layout with touch-friendly padding.
- **NFR-2.3**: **Mobile Viewport (`< 768px`)**: Single-column stacked layout. Document viewer on top with touch pinch/zoom, extraction panel below with tap-toggle bounding boxes.

### NFR-3: Cross-Browser Compatibility
- **NFR-3.1**: Verified full functionality across Chrome, Safari, Firefox, and Edge browsers on macOS, Windows, iOS, and Android.

### NFR-4: Security & Privacy Controls
- **NFR-4.1**: Synthetic document data only for sample library to protect PII.
- **NFR-4.2**: In-memory stateless processing for free-text edge requests; zero server-side database persistence of user text.
- **NFR-4.3**: API keys (e.g. `LLM_API_KEY`) secured exclusively via Cloudflare secret environment bindings; never exposed to client bundles or git repositories.

### NFR-5: Design System & Token Standard
- **NFR-5.1**: Strict Light Mode palette: White background (`#FFFFFF`), Slate-50 panels (`#F8FAFC`), Slate-800 text (`#1E293B`), Blue-700 accent (`#1D4ED8`), Emerald-500 pass (`#10B981`), Red-500 fail (`#EF4444`).
- **NFR-5.2**: Typography: Inter for main UI components, JetBrains Mono for extracted data values, JSON blocks, and code numbers.

---

## 13. Business Rules

- **BR-1**: Pre-computed extractions must be statically served for sample documents to eliminate redundant LLM API calls.
- **BR-2**: Rate limiting must enforce a ceiling of 15 free-text extraction API requests per hour per client IP address.
- **BR-3**: Sample D must always return a failed status for the subtotal calculation check to prove error auditing capability.
- **BR-4**: All bounding box coordinates must be stored and evaluated as normalized percentages (`0–100%`) relative to original image dimensions.
- **BR-5**: No lead capture forms, sales popups, or marketing CTAs may be introduced into the demo application interface.

---

## 14. Assumptions

- Sample document images are generated at high resolution (approx. 800x1100px) and stored in `/public/samples/`.
- Bounding box coordinates are manually annotated as percentage tuples `(x%, y%, w%, h%)`.
- Cloudflare Pages environment provides access to KV binding `RATE_LIMIT_KV` and secret `LLM_API_KEY`.
- Phase 1 strictly supports single-page invoices/receipts.

---

## 15. Constraints

- **Tech Stack**: React 18+, TypeScript, Vite, Tailwind CSS (Light Mode), Cloudflare Pages Functions.
- **Document Scope**: Single-page invoices and receipts (Phase 1).
- **Node.js Runtime**: Version `20.x`.
- **Development Workflow**: Mandatory Test-Driven Development (TDD) - write failing tests before implementation.
- **Test Automation**: Unit/integration tests (Vitest/Jest) and end-to-end tests (Playwright) covering all desktop, tablet, and mobile viewports.

---

## 16. Dependencies

- **Infrastructure**: Cloudflare Pages (`document.availlogic.com`), Cloudflare KV (`RATE_LIMIT_KV`).
- **External API**: Anthropic Claude 3.5 Sonnet API (`https://api.anthropic.com/v1/messages`).
- **Build Tooling**: Vite, Tailwind CSS, TypeScript compiler, Playwright test framework.

---

## 17. Risks & Mitigations

| Risk Factor | Impact | Mitigation Strategy |
| :--- | :--- | :--- |
| **LLM API Billing Overruns** | High | Enforce strict IP rate limiting (15 req/hr) via Cloudflare KV (`RATE_LIMIT_KV`). |
| **Responsive Coordinate Drift** | High | Standardize all bounding box coordinates as 0–100% responsive SVG percentage values. |
| **LLM Output Malformation** | Medium | Enforce strict JSON system prompt instructions and implement frontend schema validation fallback parsing. |
| **Edge Function Cold Starts** | Low | Utilize lightweight fetch requests to Anthropic Claude 3.5 Sonnet on Cloudflare Pages Functions. |

---

## 18. Acceptance Criteria

### AC-1: Sample Selector & Document Display
- **Given** a user opens the application,
- **When** the page loads,
- **Then** the 4 sample document cards display and clicking any card loads its document image and populates extraction data after a 1.2s simulated delay.

### AC-2: Interactive Bounding Box Overlay
- **Given** a sample document is displayed on Desktop,
- **When** the user hovers over any field row in the extraction panel,
- **Then** a semi-transparent blue SVG bounding box with a solid blue border smoothly fades in over the corresponding field on the document image.

### AC-3: Validation Error Handling (Sample D)
- **Given** Sample D ("Invoice with Errors") is selected,
- **When** extraction panel populates,
- **Then** "Line Items Sum Equals Subtotal" displays a red fail badge with variance detail `"Expected 2,750.00, found 2,000.00"`.

### AC-4: Free-Text Live Extraction
- **Given** a user enters raw invoice text into the free-text input box,
- **When** the user clicks "Extract Data",
- **Then** the system calls `/api/extract`, returns structured JSON extraction via Anthropic Claude 3.5 Sonnet, and populates header fields, line items, totals, and validation checks.

### AC-5: IP Rate Limiting
- **Given** a client IP has sent 15 free-text extraction requests in the current hour,
- **When** the 16th request is sent,
- **Then** the endpoint returns HTTP `429` and the frontend renders a rate limit banner informing the user.

### AC-6: Single-Click File Export
- **Given** extracted document data is present in the panel,
- **When** the user clicks "Export JSON" or "Export CSV",
- **Then** a appropriately formatted `.json` or `.csv` file is immediately generated and downloaded by the browser.

---

## 19. Success Metrics

- **100% Precision** of static pre-computed extraction schemas and bounding box percentage mappings.
- **100% Playwright Test Pass Rate** across Desktop, Tablet, and Mobile viewport test suites.
- **< 100ms UX Response** for desktop hover and mobile tap bounding box highlight toggles.
- **Zero API Over-Billing Incident** enforced by Cloudflare KV rate limiting.

---

## 20. Scope (Phase 1 Initial Release)

- **Included**:
  - Single-page invoice and receipt document processing.
  - Sample selector library (4 documents).
  - SVG percentage-based bounding box viewer engine.
  - Extraction panel (Header fields, line items table, financial totals, validation checks).
  - Free-text AI extraction sandbox with Cloudflare Pages Function `/api/extract`.
  - Client-side JSON & CSV export modules.
  - Multi-device responsive layout (Desktop, Tablet, Mobile).
  - Playwright E2E and unit test suite.

---

## 21. Future Scope (Phase 2 Potential Enhancements)

- **Custom Document Image Upload**: Enable users to upload their own single-page document images for live extraction (High-Priority Near-Term Roadmap).
- Client-side PDF rendering via PDF.js for uploaded user document preview.
- Direct export webhooks for Xero and QuickBooks accounting software sandbox APIs.
- Pre-loaded sample documents for healthcare billing (UB-04) and shipping bills of lading (BOL).
- Multi-page invoice extraction with page-indexed bounding box arrays.

---

## 22. Resolved Decisions & Open Questions

1. **Rate Limit Threshold (Resolved)**: Confirmed that 15 requests/hour per IP address is optimal and sufficient for demo protection without requiring bypass key complexity.
2. **Document Scope & Upload Feature (Resolved)**: Confirmed Phase 1 strictly supports single-page invoices/receipts. Custom document image upload is prioritized for addition in Phase 2. Multi-page document parsing remains deferred.

---

## 23. Change Log

| Timestamp | Type | Summary | Sections |
|-----------|------|---------|----------|
| 2026-07-24T20:44:00Z | Add | Initial creation of Product Requirements Document (PRD) for Invoice Scanner Demo | All |
| 2026-07-24T20:49:00Z | Replace | Confirmed 15 req/hr rate limit, specified single-page document constraint for Phase 1, and promoted custom image upload to high-priority Phase 2 Roadmap | Non-goals, Assumptions, Constraints, Scope, Future Scope, Resolved Decisions |
