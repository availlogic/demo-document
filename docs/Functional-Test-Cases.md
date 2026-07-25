# Functional Test Cases Specification: Invoice Scanner Demo

- **Application**: Invoice Scanner Demo (`document.availlogic.com`)
- **Version**: 1.0.0
- **Audience**: QA Engineering, Frontend Developers, TDD Test Automators
- **Status**: Implementation-Ready QA Specification

---

## 1. Overview & Test Case Conventions

This document specifies the complete functional test suite for the **Invoice Scanner Demo** web application. Test cases cover component rendering, user interactions, visual feedback, mathematical audit validation, client-side exports, and error handling states across desktop and touch viewports.

### Test Case Structure Standard
- **Feature Name**: Target UI component or functional feature area.
- **Test Case ID**: Stable, unique identifier (`FT-[CATEGORY]-[NUMBER]`).
- **Preconditions**: Initial system/UI state before test step execution.
- **Steps**: Ordered list of explicit user actions.
- **Expected Result**: Deterministic outcome, DOM assertion, or visual state.
- **Priority**: `Critical`, `High`, `Medium`, or `Low`.

---

## 2. Topbar Navigation & Header Component (`FT-TOP`)

### Feature: Topbar Navigation & Branding

#### Test Case ID: `FT-TOP-001`
- **Feature Name**: Topbar Brand Logo Navigation
- **Preconditions**: User navigates to `https://document.availlogic.com/`.
- **Steps**:
  1. Locate the AvailLogic SVG logo in component `C-01` topbar header.
  2. Verify logo rendering and link destination attribute.
  3. Click the AvailLogic logo.
- **Expected Result**:
  - Logo link has `href="https://availlogic.com"` and `target="_self"`.
  - Application initiates navigation to `https://availlogic.com`.
- **Priority**: High

#### Test Case ID: `FT-TOP-002`
- **Feature Name**: Topbar Title & Subtitle Display
- **Preconditions**: Main application mounted.
- **Steps**:
  1. Observe the text content in `C-01` topbar header.
- **Expected Result**:
  - Application title displays `"Invoice Scanner"`.
  - Subtitle badge displays `"Document AI Showcase"`.
  - Background is white (`#FFFFFF`) with bottom border Slate-200 (`#E2E8F0`) and fixed height `64px`.
- **Priority**: Low

---

## 3. Hero Guidance Banner Component (`FT-HERO`)

### Feature: Hero Guidance Banner

#### Test Case ID: `FT-HERO-001`
- **Feature Name**: Guidance Banner Render & Design Tokens
- **Preconditions**: Main application mounted.
- **Steps**:
  1. Inspect the hero banner component `C-02` above the sample selector.
- **Expected Result**:
  - Text reads: `"Select a sample document to analyze data extractions. Hover over any field to view its location on the document image."`
  - Container styling: Slate-50 background (`#F8FAFC`), 8px border radius, and `4px solid #1D4ED8` (Blue-700) left accent border.
- **Priority**: Medium

---

## 4. Sample Document Selector Toolbar (`FT-SAMP`)

### Feature: Sample Document Library Selector

#### Test Case ID: `FT-SAMP-001`
- **Feature Name**: Initial Sample A Auto-Loading State
- **Preconditions**: Initial page load on `document.availlogic.com`.
- **Steps**:
  1. Observe the sample document toolbar `C-03`.
- **Expected Result**:
  - **Sample A** card ("UK Business Invoice - Apex Systems Ltd") is active by default.
  - Active card exhibits white surface, `2px solid #1D4ED8` border, and active pill indicator.
  - Extraction panel displays data for Apex Systems Ltd (Invoice # `INV-2026-0847`).
- **Priority**: Critical

#### Test Case ID: `FT-SAMP-002`
- **Feature Name**: Sample Switching with Simulated Analysis Latency
- **Preconditions**: Application loaded with Sample A active.
- **Steps**:
  1. Click **Sample B** card ("Retail Receipt - CoffeeBean Express").
  2. Observe loading state and extraction panel updates.
- **Expected Result**:
  - Document viewer immediately displays semi-transparent backdrop spinner overlay with text `"Analysing document..."` for 1.2s.
  - After 1.2s, document viewer loads `/samples/receipt-b.png`.
  - Extraction panel updates to display CoffeeBean Express data (Flat White, Croissant, Total £11.70).
  - All 5 validation checks display Emerald Pass badges (`✓`).
- **Priority**: High

#### Test Case ID: `FT-SAMP-003`
- **Feature Name**: Switching to Sample C (International Purchase Order)
- **Preconditions**: Application loaded.
- **Steps**:
  1. Click **Sample C** card ("International PO - Shanghai Electronics Co., Ltd").
- **Expected Result**:
  - 1.2s simulated analysis loading state displays.
  - Document viewer loads `/samples/purchase-order-c.png`.
  - Extraction panel renders currency as `USD`, subtotal `2,200.00`, shipping `350.00`, and grand total `2,550.00`.
- **Priority**: High

#### Test Case ID: `FT-SAMP-004`
- **Feature Name**: Switching to Sample D (Invoice with Intentional Errors)
- **Preconditions**: Application loaded.
- **Steps**:
  1. Click **Sample D** card ("Invoice with Errors - Creative Design Studio").
- **Expected Result**:
  - Document image `/samples/contract-d.png` loads after 1.2s delay.
  - Extraction panel populates Creative Design Studio fields.
  - Validation check "Line Items Sum Equals Subtotal" displays a **Red Fail Badge** (`✕ Fail`).
  - Variance detail reads: `"Expected 2,750.00, found 2,000.00"`.
- **Priority**: Critical

---

## 5. Document Viewer & SVG Bounding Box Engine (`FT-VIEW`)

### Feature: Interactive Bounding Box Overlay Engine

#### Test Case ID: `FT-VIEW-001`
- **Feature Name**: Desktop Field Hover Bounding Box Highlight
- **Preconditions**: Sample A loaded on Desktop viewport (`>= 1024px`).
- **Steps**:
  1. Hover mouse pointer over the "Invoice #: INV-2026-0847" row in `C-05a` Header Fields card.
- **Expected Result**:
  - Field row background shifts to Blue-50 (`#EFF6FF`) with left border `3px solid #1D4ED8`.
  - An SVG `<rect>` element smoothly fades in (150ms transition) over the invoice number coordinates on the document image.
  - SVG styling: fill `rgba(59, 130, 246, 0.15)`, stroke `#3B82F6` (Blue-500), stroke-width `2px`, corner radius `rx=4`.
- **Priority**: Critical

#### Test Case ID: `FT-VIEW-002`
- **Feature Name**: Desktop Mouse Leave Bounding Box De-activation
- **Preconditions**: Mouse pointer hovering over Invoice Number row with bounding box active.
- **Steps**:
  1. Move mouse pointer away from the field row to empty space.
- **Expected Result**:
  - Field row left border resets to transparent.
  - SVG bounding box overlay smoothly fades out (opacity `0`).
- **Priority**: High

#### Test Case ID: `FT-VIEW-003`
- **Feature Name**: Mobile Field Tap Bounding Box Toggle
- **Preconditions**: Sample A loaded on Mobile viewport (`< 768px`).
- **Steps**:
  1. Tap field row "Subtotal: GBP 2,450.00" in Extraction Panel.
  2. Observe Document Viewer overlay.
  3. Tap a different row "Vendor Name: Apex Systems Ltd".
- **Expected Result**:
  - Step 1: Subtotal SVG bounding box highlights on top document viewer.
  - Step 3: Subtotal SVG bounding box de-activates and Vendor Name SVG bounding box activates.
- **Priority**: Critical

#### Test Case ID: `FT-VIEW-004`
- **Feature Name**: Line Item Row Table Hover Bounding Box
- **Preconditions**: Sample A loaded on Desktop.
- **Steps**:
  1. Hover mouse over Line Item 1 row ("Server Maintenance - 2 x GBP 800.00").
- **Expected Result**:
  - Table row background shifts to `#EFF6FF`.
  - SVG bounding box overlay highlights the exact line item row 1 bounds on source invoice image.
- **Priority**: High

---

## 6. Extraction Data Panel Components (`FT-PANEL`)

### Feature: Extraction Panel Display & Numerical Formatting

#### Test Case ID: `FT-PANEL-001`
- **Feature Name**: Header Fields Confidence Score Badges
- **Preconditions**: Sample A loaded.
- **Steps**:
  1. Inspect confidence badges in `C-05a` Header Fields card.
- **Expected Result**:
  - Each field row displays a numeric confidence percentage badge (e.g. `99.4%`).
  - Font family is JetBrains Mono for extracted values, Inter for field key labels.
- **Priority**: Medium

#### Test Case ID: `FT-PANEL-002`
- **Feature Name**: Line Items Table Formatting & Alignment
- **Preconditions**: Sample A loaded.
- **Steps**:
  1. Inspect `C-05b` Line Items Table column alignment.
- **Expected Result**:
  - Columns: Description (Left-aligned), Quantity (Right-aligned), Unit Price (Right-aligned), Amount (Right-aligned).
  - Numerical amounts rendered in JetBrains Mono font (`13px`).
- **Priority**: Medium

#### Test Case ID: `FT-PANEL-003`
- **Feature Name**: Financial Totals Card Render
- **Preconditions**: Sample A loaded.
- **Steps**:
  1. Inspect `C-05c` Financial Totals section.
- **Expected Result**:
  - Displays Subtotal (`GBP 2,450.00`), VAT (20%) (`GBP 490.00`), and Grand Total (`GBP 2,940.00`).
  - Grand Total rendered in bold JetBrains Mono `18px` with Blue-700 (`#1D4ED8`) color.
- **Priority**: High

---

## 7. Automated Validation Engine (`FT-VAL`)

### Feature: Automated Audit Rules Execution

#### Test Case ID: `FT-VAL-001`
- **Feature Name**: 100% Pass Validation Badges (Samples A, B, C)
- **Preconditions**: Sample A loaded.
- **Steps**:
  1. Scroll to `C-05d` Validation Checks card in Extraction Panel.
- **Expected Result**:
  - Displays 5 checks:
    1. `Line Items Sum Equals Subtotal` -> `✓ Pass`
    2. `Tax Calculation Correct` -> `✓ Pass`
    3. `Subtotal + Tax Equals Total` -> `✓ Pass`
    4. `Invoice Date Precedes Due Date` -> `✓ Pass`
    5. `Required Fields Present` -> `✓ Pass`
  - Pass badge styling: Emerald-50 background (`#ECFDF5`), Emerald-700 text (`#047857`), Emerald-500 checkmark icon.
- **Priority**: Critical

#### Test Case ID: `FT-VAL-002`
- **Feature Name**: Intentional Validation Failure (Sample D Subtotal Error)
- **Preconditions**: User selects **Sample D** ("Invoice with Errors").
- **Steps**:
  1. Inspect `C-05d` Validation Checks card.
- **Expected Result**:
  - "Tax Calculation Correct" displays `✓ Pass`.
  - "Line Items Sum Equals Subtotal" displays **`✕ Fail`** badge.
  - Fail badge styling: Red-50 background (`#FEF2F2`), Red-700 text (`#B91C1C`), Red-500 cross icon.
  - Details string displays: `"Expected 2,750.00, found 2,000.00"`.
- **Priority**: Critical

#### Test Case ID: `FT-VAL-003`
- **Feature Name**: Date Sequence Rule Evaluation
- **Preconditions**: Sample with Invoice Date `2026-07-15` and Due Date `2026-08-15` loaded.
- **Steps**:
  1. Inspect Validation Check 4 ("Invoice Date Precedes Due Date").
- **Expected Result**:
  - Evaluation returns `true` (`Pass`).
  - Details text confirms: `"15 July 2026 <= 15 August 2026"`.
- **Priority**: High

---

## 8. Data Export Utilities (`FT-EXP`)

### Feature: Single-Click Client Data Export

#### Test Case ID: `FT-EXP-001`
- **Feature Name**: Client-Side JSON Export Generation
- **Preconditions**: Sample A loaded.
- **Steps**:
  1. Click **"Export JSON"** button in `C-05e` Export Toolbar.
- **Expected Result**:
  - Browser instantly triggers download of file `invoice-extraction-sample-a.json`.
  - File payload contains 2-space indented valid JSON matching `ExtractionResult` interface.
  - No network call is dispatched to external servers.
- **Priority**: High

#### Test Case ID: `FT-EXP-002`
- **Feature Name**: Client-Side CSV Export Generation
- **Preconditions**: Sample A loaded.
- **Steps**:
  1. Click **"Export CSV"** button in `C-05e` Export Toolbar.
- **Expected Result**:
  - Browser instantly triggers download of file `invoice-extraction-sample-a.csv`.
  - CSV contains escaped metadata key-value rows followed by line item table headers and rows.
- **Priority**: High

---

## 9. Free-Text AI Extraction Sandbox UI (`FT-SAND`)

### Feature: Free-Text AI Sandbox Interactions

#### Test Case ID: `FT-SAND-001`
- **Feature Name**: Empty Text Input Button Disable State
- **Preconditions**: User scrolls to `C-06` Free-Text AI Sandbox section.
- **Steps**:
  1. Clear any text in the textarea input.
  2. Observe state of "Extract Data" primary button.
- **Expected Result**:
  - "Extract Data" button is disabled (`disabled` attribute present, Slate-400 background `#94A3B8`, cursor `not-allowed`).
- **Priority**: High

#### Test Case ID: `FT-SAND-002`
- **Feature Name**: Active Text Input & Loading State
- **Preconditions**: User pastes valid invoice text into sandbox textarea.
- **Steps**:
  1. Click enabled "Extract Data" button.
- **Expected Result**:
  - "Extract Data" button displays animated inline loading spinner and text `"Extracting..."`.
  - Textarea switches to read-only during API flight.
- **Priority**: High

#### Test Case ID: `FT-SAND-003`
- **Feature Name**: Successful Free-Text Extraction Render
- **Preconditions**: `POST /api/extract` returns HTTP 200 OK with `ExtractionResult` payload.
- **Steps**:
  1. Observe sandbox results container `C-08`.
- **Expected Result**:
  - Results card renders below textarea with header fields, line items table, totals, and validation checks.
  - Collapsible raw JSON view displays formatted JSON payload in JetBrains Mono font.
- **Priority**: Critical

#### Test Case ID: `FT-SAND-004`
- **Feature Name**: Rate Limit Alert Banner Render (HTTP 429)
- **Preconditions**: Backend returns HTTP status `429 Too Many Requests`.
- **Steps**:
  1. Observe alert container `C-09`.
- **Expected Result**:
  - Amber warning banner renders above sandbox input.
  - Banner styling: Amber-50 background (`#FFFBEB`), Amber-600 border (`#D97706`), Amber-800 text (`#92400E`).
  - Text reads: `"You've reached the demo extraction limit (15 reqs/hr). Please try again later."`
- **Priority**: Critical

---

## 10. Accessibility & Keyboard Focus Navigation (`FT-ACC`)

### Feature: Accessibility & ARIA Compliance

#### Test Case ID: `FT-ACC-001`
- **Feature Name**: Keyboard Focus Ring & Navigation Order
- **Preconditions**: Main application mounted.
- **Steps**:
  1. Press `Tab` key repeatedly to navigate interactive elements.
- **Expected Result**:
  - Logical focus sequence: Sample Cards -> Extraction Panel Field Rows -> Export Buttons -> Sandbox Input -> Extract Button.
  - Every focused element displays visible focus ring (`ring-2 ring-blue-500 ring-offset-2`).
- **Priority**: High

#### Test Case ID: `FT-ACC-002`
- **Feature Name**: ARIA Screen Reader Roles & Labels
- **Preconditions**: DOM structure loaded.
- **Steps**:
  1. Inspect DOM attributes of Document Viewer and Extraction Panel rows.
- **Expected Result**:
  - Document image has `role="img"` and `aria-label="Source document image for [Sample Title]"`.
  - SVG bounding box overlay layer has `aria-hidden="true"`.
  - Interactive field rows have `tabindex="0"` and `role="button"`.
- **Priority**: Medium
