# Acceptance Criteria Specification: Invoice Scanner Demo

- **Application**: Invoice Scanner Demo (`document.availlogic.com`)
- **Version**: 1.0.0
- **Audience**: Product Management, QA Engineering, Software Developers
- **Status**: Implementation-Ready QA Specification

---

## 1. Executive Summary

This document specifies the **Acceptance Criteria** for all functional features, business rules, visual requirements, and system constraints of the **Invoice Scanner Demo**, derived directly from `PRD.md`.

All acceptance conditions are defined deterministically using Given-When-Then criteria, accompanied by explicit Definitions of Done (DoD).

---

## 2. Feature Acceptance Criteria

### Feature 1: Topbar Header & Brand Navigation (`AC-1`)

#### Acceptance Conditions:
- **Given** a visitor lands on `https://document.availlogic.com/`,
- **When** the page finishes initial rendering,
- **Then**:
  - The topbar displays the AvailLogic SVG logo with link `https://availlogic.com` (`target="_self"`).
  - The application title displays `"Invoice Scanner"` with subtitle badge `"Document AI Showcase"`.
  - The layout contains zero marketing popups, sales lead capture forms, or consultation booking modals.

#### Definition of Done (DoD):
- [x] Topbar component `C-01` rendered with exact brand design tokens (`#FFFFFF` background, `64px` height).
- [x] Logo click navigates back to `availlogic.com`.
- [x] Unit test and E2E test suite pass for topbar header.

---

### Feature 2: Sample Document Selector Toolbar (`AC-2`)

#### Acceptance Conditions:
- **Given** the application is loaded,
- **When** the user inspects the sample document selector bar `C-03`,
- **Then**:
  - 4 sample document cards display: **Sample A** (UK Invoice), **Sample B** (Receipt), **Sample C** (International PO), and **Sample D** (Invoice with Errors).
  - Sample A is active by default, displaying a solid Blue-700 (`#1D4ED8`) border and `"Active"` indicator pill.
- **Given** a user clicks any sample card (A, B, C, or D),
- **When** the click event fires,
- **Then**:
  - Document Viewer shows a 1.2s simulated analysis backdrop spinner overlay (`"Analysing document..."`).
  - Document image and extraction panel data update to match the selected sample after 1.2s.

#### Definition of Done (DoD):
- [x] Pre-computed static sample JSON data defined in `sampleExtractions.ts` for Samples A–D.
- [x] 1.2s simulated analysis latency implemented for realistic UX.
- [x] Active card states conform to `Visual-Guidelines.md` tokens.

---

### Feature 3: Interactive SVG Bounding Box Engine ("X-Ray Vision") (`AC-3`)

#### Acceptance Conditions:
- **Given** a sample document is displayed on Desktop (`>= 1024px`),
- **When** the user hovers over any field row in the Extraction Panel,
- **Then**:
  - The field row displays a Blue-50 background (`#EFF6FF`) and Blue-700 left highlight border (`3px solid #1D4ED8`).
  - A semi-transparent SVG bounding box rectangle (`fill: rgba(59, 130, 246, 0.15)`, `stroke: #3B82F6`, `stroke-width: 2px`, `rx: 4px`) smoothly fades in (150ms transition) over the corresponding target field on the document image.
- **Given** a user moves the mouse pointer away from the field row,
- **When** the mouseleave event fires,
- **Then** the SVG bounding box rectangle smoothly fades out.
- **Given** the application is loaded on Mobile (`< 768px`),
- **When** a user taps a field row,
- **Then** the corresponding SVG bounding box toggles active on the top document viewer container.

#### Definition of Done (DoD):
- [x] All bounding box coordinates stored as normalized percentages ($0\% - 100\%$) relative to image dimensions.
- [x] SVG overlay layer uses `viewBox="0 0 100 100"` with `preserveAspectRatio="none"`.
- [x] Hover (desktop) and tap (mobile) interactions pass E2E assertions across viewports.

---

### Feature 4: Automated Validation Engine & Error Auditing (`AC-4`)

#### Acceptance Conditions:
- **Given** Sample A, B, or C is loaded,
- **When** the Extraction Panel populates,
- **Then** all 5 validation checks (Line Items Sum, Tax Calculation, Subtotal + Tax, Date Sequence, Required Fields) display Emerald Pass badges (`✓ Pass`).
- **Given** **Sample D** ("Invoice with Errors") is selected,
- **When** the Extraction Panel populates,
- **Then**:
  - "Line Items Sum Equals Subtotal" displays a **Red Fail Badge** (`✕ Fail`).
  - Variance detail text explicitly displays: `"Expected 2,750.00, found 2,000.00"`.
  - All other valid checks display Emerald Pass badges.

#### Definition of Done (DoD):
- [x] `validationEngine.ts` computes mathematical check rules deterministically.
- [x] Pass badges styled with Emerald-50 background (`#ECFDF5`) and Emerald-700 text (`#047857`).
- [x] Fail badges styled with Red-50 background (`#FEF2F2`) and Red-700 text (`#B91C1C`).

---

### Feature 5: Free-Text AI Extraction Sandbox (`AC-5`)

#### Acceptance Conditions:
- **Given** a user enters unstructured invoice text into the free-text textarea,
- **When** the user clicks "Extract Data",
- **Then**:
  - Frontend dispatches `POST /api/extract` request with payload `{ "text": string }`.
  - Button displays inline loading spinner and text `"Extracting..."`.
  - On HTTP 200 OK, structured extraction results render below the textarea containing Header Fields, Line Items Table, Financial Totals, Validation Checks, and collapsible raw JSON viewer.
- **Given** a client IP has sent 15 requests in the current hour window,
- **When** the client dispatches a 16th request to `/api/extract`,
- **Then**:
  - Backend returns HTTP status `429 Too Many Requests`.
  - Frontend renders an Amber rate limit alert banner: `"You've reached the demo extraction limit (15 reqs/hr). Please try again later."`

#### Definition of Done (DoD):
- [x] `functions/api/extract.ts` integrates with Anthropic Claude 3.5 Sonnet API.
- [x] `functions/api/_middleware.ts` enforces 15 req/hr IP rate limit via Cloudflare KV (`RATE_LIMIT_KV`).
- [x] Unstructured text input is validated for length ($10 \le \text{length} \le 10,000$).

---

### Feature 6: Single-Click Data Export Utilities (`AC-6`)

#### Acceptance Conditions:
- **Given** extracted document data is present in the panel,
- **When** the user clicks "Export JSON",
- **Then** a `.json` file formatted with 2-space indentation containing complete extraction data is immediately downloaded by the browser.
- **Given** extracted document data is present in the panel,
- **When** the user clicks "Export CSV",
- **Then** a appropriately formatted `.csv` file containing header metadata and line item rows is immediately downloaded by the browser.

#### Definition of Done (DoD):
- [x] `exportUtils.ts` generates Blob files entirely client-side without server storage.
- [x] Filenames formatted as `invoice-extraction-[DOCUMENT_ID].[json|csv]`.
- [x] CSV output properly escapes commas and double-quote characters.

---

### Feature 7: Multi-Device Responsive Layout (`AC-7`)

#### Acceptance Conditions:
- **Given** a Desktop viewport (`>= 1024px`),
- **When** the page renders,
- **Then** Document Viewer (left) and Extraction Panel (right) display in a side-by-side 50/50 split container.
- **Given** a Mobile viewport (`< 768px`),
- **When** the page renders,
- **Then** layout stacks vertically with Document Viewer pinned to top and Extraction Panel scrollable below.

#### Definition of Done (DoD):
- [x] Verified zero layout breaking across 375px, 768px, and 1280px screen widths.
- [x] Touch targets satisfy minimum dimensions of $44 \times 44\text{px}$ on touch viewports.

---

## 3. Global Definition of Done (DoD) Checklist

- [x] All 7 Feature Acceptance Criteria met and verified.
- [x] 100% Vitest unit and integration test pass rate.
- [x] 100% Playwright E2E test pass rate across Desktop, Tablet, and Mobile browser profiles.
- [x] Zero TypeScript compilation errors (`tsc --noEmit`).
- [x] Design token compliance verified against `Visual-Guidelines.md`.
- [x] Cloudflare infrastructure bindings (`wrangler.toml` with `RATE_LIMIT_KV`) properly configured.
