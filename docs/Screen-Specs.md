# Screen Specifications: Invoice Scanner Demo

- **Project**: Invoice Scanner Demo (`document.availlogic.com`)
- **Product Category**: Intelligent Document Processing (IDP) / Document AI Showcase
- **Version**: 1.0.0
- **Status**: Approved & Implementation-Ready

---

## 1. Screen 1: Main Demo Workspace Screen (`/`)

### 1.1 Overview
- **Screen Name**: Main Invoice Scanner Workspace
- **Route / URL**: `https://document.availlogic.com/`
- **Purpose**: Serve as the primary interactive showcase for Document AI data extraction, visual SVG bounding box overlays, and automated math compliance checks.
- **User Goals**:
  - Select sample invoices/receipts to see extraction accuracy.
  - Hover or tap extracted data fields to view visual bounding box locations on source documents.
  - Verify automated mathematical audit checks (Subtotal, Tax, Total, Date validation).
  - Export structured data to JSON or CSV format.

---

### 1.2 Layout & Structural Hierarchy

```
┌────────────────────────────────────────────────────────────────────────┐
│ [C-01] Topbar Header: Logo, Title, Subtitle, Help Tip                   │
├────────────────────────────────────────────────────────────────────────┤
│ [C-02] Hero Intro Banner: Value proposition & basic usage instructions   │
├────────────────────────────────────────────────────────────────────────┤
│ [C-03] Sample Document Library Toolbar: 4 Sample Cards (A, B, C, D)    │
├────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────┬─────────────────────────────────┐ │
│ │ [C-04] Document Viewer Container │ [C-05] Extraction Panel         │ │
│ │                                  │  - [C-05a] Header Fields Card   │ │
│ │  - High-res Document Image       │  - [C-05b] Line Items Table     │ │
│ │  - SVG Bounding Box Layer        │  - [C-05c] Financial Totals     │ │
│ │  - Simulated Analysis Overlay    │  - [C-05d] Validation Checks    │ │
│ │                                  │  - [C-05e] Export Action Bar    │ │
│ └──────────────────────────────────┴─────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────┘
```

#### Responsive Viewport Layout Rules
- **Desktop Viewport (`>= 1024px`)**: Side-by-side 50/50 split container. Document Viewer sticky on left, Extraction Panel scrollable on right.
- **Tablet Viewport (`768px - 1023px`)**: Adaptive side-by-side layout with touch-optimized margins and enlarged tap targets.
- **Mobile Viewport (`< 768px`)**: Stacked single-column layout. Document Viewer fixed at top (with pinch/zoom), Extraction Panel below.

---

### 1.3 Component Specifications

#### C-01: Topbar Header Component
- **Purpose**: Brand identification, application title, and navigation.
- **Sub-elements**:
  - `LogoLink`: AvailLogic SVG Logo linking to `https://availlogic.com` (`target="_self"`).
  - `AppTitle`: Text `"Invoice Scanner"`.
  - `AppSubtitle`: Badge `"Document AI Showcase"`.
- **States**:
  - `Default`: Clean white background, slate border bottom (`#E2E8F0`), fixed height `64px`.
- **Interactions**: Clicking logo opens AvailLogic homepage.

#### C-02: Hero Intro Banner Component
- **Purpose**: Orient first-time visitors on how to interact with the demo.
- **Content**: `"Select a sample document to analyze data extractions. Hover over any field to view its location on the document image."`
- **Styling**: Light Slate-50 background (`#F8FAFC`), rounded corners (`8px`), subtle slate border (`#E2E8F0`), blue-700 left accent border (`4px solid #1D4ED8`).

#### C-03: Sample Document Library Selector Toolbar
- **Purpose**: Allow users to switch between static sample documents.
- **Sample Cards**:
  1. **Sample A**: UK Business Invoice (*Apex Systems Ltd*) – 100% Pass.
  2. **Sample B**: Retail Receipt (*CoffeeBean Express*) – 100% Pass.
  3. **Sample C**: International Purchase Order (*Shanghai Electronics Co., Ltd*) – 100% Pass.
  4. **Sample D**: Invoice with Errors (*Creative Design Studio*) – Intentional Subtotal Sum Failure.
- **Card States**:
  - `Default`: Slate-50 surface, subtle border, gray text.
  - `Hover`: Border turns Blue-400 (`#60A5FA`), cursor pointer.
  - `Active / Selected`: White surface, solid Blue-700 border (`2px #1D4ED8`), subtle blue shadow, active indicator pill (`"Selected"`).
- **Interactions**: Clicking any card triggers sample load sequence (1.2s analysis overlay, updates viewer and panel).

#### C-04: Document Viewer Container & SVG Bounding Box Engine
- **Purpose**: Render document image and responsive SVG bounding box overlays.
- **Sub-elements**:
  - `ImageWrapper`: Container maintaining relative aspect ratio of sample image.
  - `DocumentImage`: High-resolution document image (`800x1100px` source).
  - `SVGOverlayLayer`: Absolutely-positioned SVG element superimposed directly over `DocumentImage`.
  - `SVGBoundingBox`: Semi-transparent blue rectangle (`fill: rgba(59, 130, 246, 0.15)`, `stroke: #3B82F6`, `stroke-width: 2px`, `rx: 4px`).
  - `LoadingOverlay`: Semi-transparent backdrop with animated spinner and text `"Analysing document..."`.
- **Coordinates Format**: Percentage values (`x%`, `y%`, `width%`, `height%`) relative to original image size to ensure perfect scaling across viewports.
- **Interactions**:
  - Desktop: Fades in target SVG bounding box overlay on extraction field hover (150ms transition).
  - Mobile: Toggles target SVG bounding box on field tap.

#### C-05: Extraction Data Panel
- **Purpose**: Display structured data extracted from the active document.
- **Sub-components**:

##### C-05a: Header Fields Card
- **Fields Displayed**: Invoice #, Invoice Date, Due Date, Vendor Name, Vendor Address, Customer Name, Currency, Payment Terms.
- **Row Anatomy**: Key Label (Muted Slate-500), Value (JetBrains Mono Slate-800), Confidence Badge (e.g. `99.4%`).
- **Interactive State**: Hovering field row highlights left border in Blue-700 (`#1D4ED8`) and triggers corresponding SVG bounding box on document viewer.

##### C-05b: Line Items Table Card
- **Columns**: Description, Quantity, Unit Price, Line Amount.
- **Formatting**: JetBrains Mono for numbers and prices. Right-aligned amounts.
- **Interactive State**: Hovering any table row highlights the row background (`#EFF6FF`) and displays the bounding box covering that line item on the invoice.

##### C-05c: Financial Totals Card
- **Fields**: Subtotal, Tax Rate (%), Tax Amount, Grand Total.
- **Styling**: Subtotal & Tax rendered in standard font weight; Grand Total bold JetBrains Mono in Blue-700 font (`18px`).

##### C-05d: Validation Checks Card
- **Checks Rendered**:
  1. `Line Items Sum Equals Subtotal`
  2. `Tax Calculation Correct`
  3. `Subtotal + Tax Equals Total`
  4. `Invoice Date Precedes Due Date`
  5. `Required Fields Present`
- **Badge Types**:
  - `Pass Badge`: Emerald-500 icon (`✓`) with Emerald-50 background (`#ECFDF5`) and text `Pass`.
  - `Fail Badge`: Red-500 icon (`✕`) with Red-50 background (`#FEF2F2`) and text `Fail`.
- **Variance Details**: When failed (Sample D), renders detail string: `"Expected 2,750.00, found 2,000.00"`.

##### C-05e: Export Action Toolbar
- **Actions**:
  - `Export JSON`: Triggers client-side `.json` blob creation and download.
  - `Export CSV`: Triggers client-side `.csv` blob creation and download.
- **Button Styling**: Secondary outline buttons with download icon, hover background Slate-100 (`#F1F5F9`).

---

### 1.4 State Specifications

| State Name | Trigger / Condition | UI Representation |
| :--- | :--- | :--- |
| **Initial Loading** | App initial mount or sample card click | Viewer displays 1.2s loading backdrop + spinner `"Analysing document..."`. Extraction panel shows skeleton loaders. |
| **Sample Populated (Pass)** | Sample A, B, or C loaded | Extraction panel populates; 5 validation checks display Emerald Pass badges (`✓`). |
| **Sample Populated (Fail)** | Sample D loaded | Extraction panel populates; Subtotal check displays Red Fail badge (`✕`) with variance detail. |
| **Field Hovered (Desktop)** | Mouse over field row in panel | Field row displays left blue highlight border; SVG bounding box fades in on document image. |
| **Field Tapped (Mobile)** | Touch tap field row in panel | Field row highlighted; SVG bounding box toggled active on viewer. |

---

## 2. Screen 2: Free-Text AI Extraction Sandbox Section

### 2.1 Overview
- **Location**: Rendered directly below Main Workspace on `/`.
- **Purpose**: Provide a live sandbox for testing AI text extraction on raw invoice text using Cloudflare Pages Functions and Anthropic Claude 3.5 Sonnet.
- **User Goals**:
  - Paste custom invoice text.
  - Execute live LLM extraction.
  - View real-time JSON and structured results.

---

### 2.2 Component Specifications

#### C-06: Sandbox Input Container
- **Sub-elements**:
  - `SectionHeader`: `"Live Free-Text AI Sandbox"`.
  - `TextareaInput`: Multi-line text input (minimum height `160px`, placeholder text displaying sample invoice string).
  - `SubmitButton`: `"Extract Data"` primary button (Blue-700 `#1D4ED8`, white text, hover `#1E40AF`).
  - `ClearButton`: Secondary text button to clear textarea content.
- **Input Rules**:
  - Max text length: `4,000` characters.
  - Submit button disabled if textarea is empty or whitespace only.

#### C-07: Sandbox Processing State
- **UI Feedback**:
  - Submit button displays animated spinner and text `"Extracting..."`.
  - Textarea is set to read-only during API flight.

#### C-08: Sandbox Results Display Component
- **Structure**: Rendered immediately below textarea upon HTTP `200` response.
- **Cards Rendered**:
  - `Extracted Header & Totals`: Formatted key-value cards.
  - `Extracted Line Items Table`: Clean table view.
  - `Validation Rules`: Automated check badges evaluated on live extracted numbers.
  - `Raw JSON View`: Collapsible syntax-highlighted JSON viewer (`JetBrains Mono`).

#### C-09: Sandbox Rate Limit Alert Banner (HTTP 429)
- **Trigger**: Server returns HTTP `429 Too Many Requests` (exceeded 15 reqs/hr limit per IP).
- **Styling**: Amber-500 background fill (`#FFFBEB`), Amber-600 border (`#D97706`), Amber-800 text (`#92400E`), warning icon (`⚠️`).
- **Text Content**: `"You've reached the demo extraction limit (15 requests/hour). Please try again later or evaluate our pre-loaded document samples above."`

---

## 3. Validation Rules & Constraints

### 3.1 Field Validation Matrix

| Field | Type | Formatting / Constraint | Bounding Box Required |
| :--- | :--- | :--- | :--- |
| **Invoice Number** | String | Alphanumeric (e.g. `INV-2026-0847`) | Yes (`x%, y%, w%, h%`) |
| **Invoice Date** | Date | ISO `YYYY-MM-DD` / Localized | Yes (`x%, y%, w%, h%`) |
| **Due Date** | Date | ISO `YYYY-MM-DD` / Localized | Yes (`x%, y%, w%, h%`) |
| **Vendor Name** | String | Free text | Yes (`x%, y%, w%, h%`) |
| **Subtotal** | Number | Decimal 2 places, with currency symbol | Yes (`x%, y%, w%, h%`) |
| **Tax Rate** | Number | Percentage (e.g. `20%`) | Yes (`x%, y%, w%, h%`) |
| **Tax Amount** | Number | Decimal 2 places | Yes (`x%, y%, w%, h%`) |
| **Grand Total** | Number | Decimal 2 places | Yes (`x%, y%, w%, h%`) |
| **Line Item Description**| String | Free text | Yes (`x%, y%, w%, h%`) |
| **Line Item Amount** | Number | Decimal 2 places | Yes (`x%, y%, w%, h%`) |

---

## 4. Accessibility Specifications (WCAG 2.1 AA)

- **ARIA Roles & Labels**:
  - Document image wrapper: `role="img"`, `aria-label="Source document image for [Sample Name]"`.
  - SVG bounding box overlay: `aria-hidden="true"` (visual enhancement; data is accessible via panel).
  - Extraction field rows: `tabindex="0"`, `role="button"`, `aria-label="Highlight location of [Field Name] on document image"`.
- **Keyboard Focus Navigation**:
  - Logical focus sequence: Sample Cards -> Extraction Panel Fields -> Export Buttons -> Sandbox Input -> Extract Button.
  - Visible focus indicator: `ring-2 ring-blue-500 ring-offset-2` on focused elements.
- **Screen Reader Announcements**:
  - Sample loading: `aria-live="polite"` announces `"Loading sample document..."` and `"Extraction complete"`.
  - Sandbox execution: `aria-live="polite"` announces `"Live extraction completed successfully"`.
