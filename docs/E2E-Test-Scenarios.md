# End-to-End (E2E) Test Scenarios Specification: Invoice Scanner Demo

- **Application**: Invoice Scanner Demo (`document.availlogic.com`)
- **Version**: 1.0.0
- **Audience**: QA Engineering, Playwright Test Engineers, Product Management
- **Status**: Implementation-Ready QA Specification

---

## 1. Overview & E2E Testing Objectives

This document specifies the complete **End-to-End (E2E)** automated test suite for the **Invoice Scanner Demo**, derived directly from `User-Flows.md` and `UI-Layouts.md`. 

E2E scenarios validate complete multi-step user journeys, cross-component state transitions, visual overlay responsiveness, client export file downloads, and mobile touch interactions using **Playwright**.

### Browser Viewport Configurations
- **Desktop Profile**: Width `1280px`, Height `800px` (Side-by-side 50/50 split layout).
- **Tablet Profile**: Width `820px`, Height `1180px` (Adaptive 50/50 layout with enlarged touch targets).
- **Mobile Profile**: Width `375px`, Height `812px` (Single-column stacked layout).

---

## 2. E2E User Journey Scenarios

### Scenario 1: Sample Document Selection & Desktop X-Ray Bounding Box Exploration

#### Scenario ID: `E2E-JOURNEY-001`
- **Target Persona**: Sarah Jenkins (Accounts Payable Lead)
- **Primary Source User Flow**: `User-Flows.md` Section 3.1 (Journey 1)
- **Viewport**: Desktop (`1280x800`)
- **Initial State**: Visitor lands on `https://document.availlogic.com/`.

#### Multi-Step Action Sequence:
1. **Initial Render Assertions**:
   - Assert topbar title `"Invoice Scanner"` and subtitle `"Document AI Showcase"` are visible.
   - Assert **Sample A** ("UK Business Invoice") card is highlighted as selected by default.
   - Assert Document Viewer displays sample image `/samples/invoice-a.png`.
   - Assert Extraction Panel populates metadata for Apex Systems Ltd (Invoice # `INV-2026-0847`).

2. **Sample Switch Action**:
   - Click Sample Document Card **Sample B** ("Retail Receipt - CoffeeBean Express").
   - Assert simulated loading overlay `"Analysing document..."` appears over viewer.
   - Wait for 1.2s analysis delay to complete.
   - Assert Document Viewer updates image to `/samples/receipt-b.png`.
   - Assert Extraction Panel displays CoffeeBean Express data (Flat White, Croissant, Total `£11.70`).

3. **Interactive Bounding Box Hover**:
   - Hover mouse over field row "Invoice Date: 15 July 2026" in Extraction Panel.
   - Assert an SVG `<rect>` bounding box element becomes visible over the document viewer.
   - Assert SVG stroke color is `#3B82F6` (Blue-500) and fill is `rgba(59, 130, 246, 0.15)`.
   - Move mouse pointer away from field row.
   - Assert SVG bounding box element fades out (opacity `0`).

#### Business Outcome Assertions:
- Bidirectional synchronization between extracted data rows and visual bounding box overlays functions with $<100\text{ms}$ latency.

---

### Scenario 2: Exception & Math Error Auditing (Sample D)

#### Scenario ID: `E2E-JOURNEY-002`
- **Target Persona**: Marcus Vance (Finance Director)
- **Primary Source User Flow**: `User-Flows.md` Section 3.2 (Journey 2)
- **Viewport**: Desktop (`1280x800`)
- **Initial State**: Application loaded with default sample.

#### Multi-Step Action Sequence:
1. **Select Error Sample Card**:
   - Click **Sample D** card ("Invoice with Errors - Creative Design Studio").
   - Wait for 1.2s analysis loading state to complete.
   - Assert document image updates to `/samples/contract-d.png`.

2. **Validation Checks Card Inspection**:
   - Scroll to `C-05d` Validation Checks card in Extraction Panel.
   - Assert "Tax Calculation Correct" displays an Emerald Pass badge (`✓ Pass`).
   - Assert "Line Items Sum Equals Subtotal" displays a **Red Fail Badge** (`✕ Fail`).
   - Assert variance detail text reads: `"Expected 2,750.00, found 2,000.00"`.

3. **Visual Proof Inspection**:
   - Hover mouse over Subtotal row in Extraction Panel.
   - Assert SVG bounding box highlights the subtotal field on Creative Design Studio invoice image.

#### Business Outcome Assertions:
- Automated validation engine correctly catches and flags vendor calculation errors without false passes.

---

### Scenario 3: Live Free-Text AI Extraction Sandbox Execution

#### Scenario ID: `E2E-JOURNEY-003`
- **Target Persona**: Elena Rostova (Enterprise Systems Evaluator)
- **Primary Source User Flow**: `User-Flows.md` Section 3.3 (Journey 3)
- **Viewport**: Desktop (`1280x800`)
- **Initial State**: Visitor scrolls down to Free-Text AI Extraction Sandbox section.

#### Multi-Step Action Sequence:
1. **Input Raw Invoice Text**:
   - Focus multi-line text input box in `C-06` Sandbox container.
   - Paste raw invoice string:
     ```text
     INVOICE # INV-2026-9901
     Vendor: TechCorp Global Ltd
     Date: 20 July 2026
     Items:
     - Cloud Server Hosting: 1 x 450.00 = 450.00
     - Database Subscription: 1 x 150.00 = 150.00
     Subtotal: 600.00
     VAT (20%): 120.00
     Total Amount: 720.00
     ```
   - Assert "Extract Data" primary button becomes enabled.

2. **Execute AI Extraction**:
   - Click "Extract Data" button.
   - Assert button displays inline loading spinner and text `"Extracting..."`.
   - Mock backend endpoint `POST /api/extract` returns HTTP 200 OK.

3. **Inspect Output Cards**:
   - Assert sandbox results container `C-08` renders below input box.
   - Assert extracted fields render: Vendor `"TechCorp Global Ltd"`, Total `"720.00"`.
   - Assert 5 validation checks display `✓ Pass`.
   - Click collapsible "Raw JSON View" button.
   - Assert formatted JSON block displays in JetBrains Mono font.

#### Business Outcome Assertions:
- Live unstructured text input is parsed and rendered into structured JSON schema matching pre-computed sample format.

---

### Scenario 4: Single-Click JSON and CSV Data Export Flow

#### Scenario ID: `E2E-JOURNEY-004`
- **Target Persona**: Sarah Jenkins (AP Lead) / Bookkeeper
- **Primary Source User Flow**: `User-Flows.md` Section 3.4 (Journey 4)
- **Viewport**: Desktop (`1280x800`)
- **Initial State**: Sample A loaded with extraction data visible.

#### Multi-Step Action Sequence:
1. **Export JSON Action**:
   - Click **"Export JSON"** button in `C-05e` Export Action Bar.
   - Intercept browser download event using Playwright `page.waitForEvent('download')`.
   - Assert suggested filename is `invoice-extraction-sample-a.json`.
   - Read downloaded file content and assert valid JSON containing `headerFields`, `lineItems`, `totals`, and `validationResults`.

2. **Export CSV Action**:
   - Click **"Export CSV"** button in `C-05e` Export Action Bar.
   - Intercept browser download event.
   - Assert suggested filename is `invoice-extraction-sample-a.csv`.
   - Read file content and assert presence of headers: `"Document ID","sample-a"`, `"Line Item #","Description","Quantity","Unit Price","Amount"`.

#### Business Outcome Assertions:
- Data export modules generate valid, ingest-ready `.json` and `.csv` files entirely client-side without server roundtrips.

---

### Scenario 5: Mobile Stacked Viewport Experience & Touch Interaction

#### Scenario ID: `E2E-JOURNEY-005`
- **Target Persona**: Mobile Evaluator / Smartphone Visitor
- **Primary Source User Flow**: `User-Flows.md` Section 3.5 (Journey 5)
- **Viewport**: Mobile (`375x812`, iPhone 13 profile)
- **Initial State**: Mobile browser navigates to `document.availlogic.com`.

#### Multi-Step Action Sequence:
1. **Mobile Layout Verification**:
   - Assert layout renders as a single-column stacked view.
   - Assert Document Viewer is pinned in top region with pinch/zoom container wrapper.
   - Assert Sample Selector displays horizontally scrollable document cards.
   - Assert Extraction Panel cards stack vertically below viewer.

2. **Touch Tap Bounding Box Toggle**:
   - Tap field row "VAT (20%): GBP 490" in Extraction Panel.
   - Assert Document Viewer overlay highlights target SVG bounding box over VAT amount on invoice image.
   - Tap field row "Invoice #: INV-2026-0847".
   - Assert VAT SVG bounding box de-activates and Invoice Number SVG bounding box activates.

#### Business Outcome Assertions:
- Interface remains 100% usable on touch mobile devices with touch target sizes $\ge 44\times 44\text{px}$ and responsive SVG bounding box toggles.

---

## 3. E2E Scenario Traceability Summary

| Scenario ID | User Journey | Viewport | Target Assertion Focus |
| :--- | :--- | :--- | :--- |
| `E2E-JOURNEY-001` | Journey 1: Sample Selector & Hover Overlay | Desktop | 1.2s loading state, hover SVG bounding box fade-in/out |
| `E2E-JOURNEY-002` | Journey 2: Error Auditing (Sample D) | Desktop | Intentional Subtotal Red Fail badge & variance string |
| `E2E-JOURNEY-003` | Journey 3: Free-Text AI Sandbox | Desktop | Live text POST `/api/extract`, JSON syntax view |
| `E2E-JOURNEY-004` | Journey 4: Single-Click Data Export | Desktop | Client JSON & CSV file download blob schemas |
| `E2E-JOURNEY-005` | Journey 5: Mobile Touch Experience | Mobile | Stacked column layout, touch tap SVG bounding box toggle |
