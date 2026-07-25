# UI Layouts & Wireframes Specification: Invoice Scanner Demo

- **Project**: Invoice Scanner Demo (`document.availlogic.com`)
- **Product Category**: Intelligent Document Processing (IDP) / Document AI Showcase
- **Version**: 1.0.0
- **Status**: Approved & Implementation-Ready

---

## 1. Spatial Structure & Layout Architecture

The application layout is structured around a central 50/50 dual-pane viewing experience that links original source document images on the left with structured data extraction panels on the right.

### 1.1 Page Regions Hierarchy

```
┌────────────────────────────────────────────────────────────────────────┐
│ Region 1: Header Topbar (Fixed height: 64px)                           │
├────────────────────────────────────────────────────────────────────────┤
│ Region 2: Hero Guidance Banner                                         │
├────────────────────────────────────────────────────────────────────────┤
│ Region 3: Sample Document Selector Toolbar                             │
├────────────────────────────────────────────────────────────────────────┤
│ Region 4: Main Dual-Pane Demo Workspace                                │
│ ┌──────────────────────────────────┬─────────────────────────────────┐ │
│ │ Region 4A: Document Viewer       │ Region 4B: Extraction Data Panel│ │
│ │  - Image Container & Overlay     │  - Header Fields Card           │ │
│ │  - SVG Bounding Box Engine       │  - Line Items Table Card        │ │
│ │                                  │  - Financial Totals Card        │ │
│ │                                  │  - Validation Checks Card       │ │
│ │                                  │  - Export Action Toolbar        │ │
│ └──────────────────────────────────┴─────────────────────────────────┘ │
├────────────────────────────────────────────────────────────────────────┤
│ Region 5: Live Free-Text AI Sandbox Section                            │
│  - Textarea Input & Action Controls                                    │
│  - Live JSON & Extracted Card Output                                   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Multi-Device Viewport Layouts

### 2.1 Desktop Viewport Layout (`>= 1024px`)
- **Structure**: 50/50 side-by-side split grid container (max-width `1440px`, centered).
- **Behavior**: Document Viewer sticky on left pane; Extraction Panel scrollable on right pane.
- **Interaction**: Mouse hover over field row triggers corresponding SVG bounding box on document image viewer.

```mermaid
flowchart TD
    subgraph DesktopLayout ["Desktop Viewport (>= 1024px) - Dual Column 50/50 Split"]
        direction TB
        Header["Topbar Header (Logo | Title | Subtitle)"]
        Hero["Hero Intro Banner"]
        Selector["Sample Selector Bar (Sample A | Sample B | Sample C | Sample D)"]
        
        subgraph SplitContainer ["Main Workspace Split Grid (50 / 50)"]
            direction LR
            subgraph LeftCol ["Left Column: Document Viewer (Sticky)"]
                Viewer["Document Image Wrapper + SVG Bounding Box Overlay Layer"]
            end
            subgraph RightCol ["Right Column: Extraction Panel (Scrollable)"]
                HeaderFields["Header Fields Card"]
                LineItems["Line Items Table Card"]
                Totals["Financial Totals Card"]
                Validation["Validation Checks Card"]
                ExportBar["Export Action Bar (JSON | CSV)"]
            end
        end
        
        Sandbox["Free-Text Live AI Sandbox Section"]

        Header --> Hero --> Selector --> SplitContainer --> Sandbox
    end
```

---

### 2.2 Tablet Viewport Layout (`768px - 1023px`)
- **Structure**: Adaptive 50/50 side-by-side grid with optimized padding (`16px`).
- **Behavior**: Document viewer and extraction panel scale proportionally.
- **Interaction**: Enlarged tap targets (`44px` height) support both touch tapping and stylus interaction.

---

### 2.3 Mobile Viewport Layout (`< 768px`)
- **Structure**: Single-column stacked layout.
- **Top Region**: Document Viewer pinned to upper viewport with touch pinch/zoom capability.
- **Bottom Region**: Scrollable Extraction Panel cards stacked vertically.
- **Interaction**: Tapping a field row toggles active SVG bounding box overlay on document viewer.

```mermaid
flowchart TD
    subgraph MobileLayout ["Mobile Viewport (< 768px) - Single Column Stacked"]
        direction TB
        MHeader["Topbar Header (Compact)"]
        MSelector["Sample Selector (Scrollable Horizontal Cards)"]
        MViewer["Document Viewer (Pinch / Zoom Enabled)"]
        MHeaderFields["Header Fields Card (Tap to Highlight)"]
        MLineItems["Line Items Table Card"]
        MTotals["Financial Totals Card"]
        MValidation["Validation Checks Card"]
        MExport["Export Action Bar (JSON | CSV)"]
        MSandbox["Free-Text Live AI Sandbox Section"]

        MHeader --> MSelector --> MViewer --> MHeaderFields --> MLineItems --> MTotals --> MValidation --> MExport --> MSandbox
    end
```

---

## 3. Structural ASCII Wireframes

### 3.1 Desktop Wireframe (`1440px`)

```
+--------------------------------------------------------------------------------------------------+
| [LOGO] AvailLogic   Invoice Scanner  [Document AI Showcase]                         availlogic.com |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
| [!] Select a sample document to analyze extractions. Hover over any field to view its location.  |
|                                                                                                  |
| SAMPLE DOCUMENTS:                                                                                |
| +-------------------------+ +-------------------------+ +-------------------+ +------------------+ |
| | [•] Sample A: UK Invoice| | [ ] Sample B: Receipt   | | [ ] Sample C: PO  | | [ ] Sample D: Err| |
| +-------------------------+ +-------------------------+ +-------------------+ +------------------+ |
|                                                                                                  |
| +-----------------------------------------------+ +--------------------------------------------+ |
| | DOCUMENT VIEWER (Left 50%)                    | | EXTRACTION DATA PANEL (Right 50%)          | |
| |                                               | |                                            | |
| | +-------------------------------------------+ | | HEADER METADATA                            | |
| | |  APEX SYSTEMS LTD        INVOICE          | | | +----------------------------------------+ | |
| | |  Invoice #: INV-2026-0847                 | | | | Invoice #:    INV-2026-0847      [99.4%] | | |
| | |  +-------------------------------------+  | | | | Date:         15 July 2026       [99.8%] | | |
| | |  | Bounding Box Overlay (SVG)          |  | | | | Vendor:       Apex Systems Ltd   [99.1%] | | |
| | |  | fill: rgba(59,130,246,0.15)            |  | | | +----------------------------------------+ | |
| | |  | stroke: #3B82F6 (2px solid)             |  | | |                                            | |
| | |  +-------------------------------------+  | | | LINE ITEMS TABLE                           | |
| | |                                           | | | +----------------------------------------+ | |
| | |  Description          Qty   Price   Total | | | | Description        Qty   Price   Total | | |
| | |  Server Maintenance    2   £800.00 £1600.0| | | | Server Maintenance   2  £800.00 £1600.00| | |
| | |  SSL Certificate       1   £150.00  £150.0| | | | SSL Certificate      1  £150.00  £150.00| | |
| | |                                           | | | +----------------------------------------+ | |
| | |  Subtotal:                 £2,450.00      | | |                                            | |
| | |  VAT (20%):                  £490.00      | | | FINANCIAL TOTALS                           | |
| | |  Grand Total:              £2,940.00      | | | +----------------------------------------+ | |
| | +-------------------------------------------+ | | | Subtotal:                 GBP 2,450.00  | | |
| |                                               | | | VAT (20%):                  GBP   490.00  | | |
| |                                               | | | Grand Total:              GBP 2,940.00  | | |
| |                                               | | +----------------------------------------+ | |
| |                                               | |                                            | |
| |                                               | | AUTOMATED VALIDATION CHECKS                | |
| |                                               | | +----------------------------------------+ | |
| |                                               | | | [✓ Pass] Line Items Sum Equals Subtotal | | |
| |                                               | | | [✓ Pass] Tax Calculation Correct        | | |
| |                                               | | | [✓ Pass] Subtotal + Tax Equals Total    | | |
| |                                               | | +----------------------------------------+ | |
| |                                               | |                                            | |
| |                                               | | EXPORT DATA                                | |
| |                                               | | [ Export JSON ]    [ Export CSV ]          | |
| +-----------------------------------------------+ +--------------------------------------------+ |
|                                                                                                  |
| LIVE FREE-TEXT AI EXTRACTION SANDBOX                                                             |
| +----------------------------------------------------------------------------------------------+ |
| | Paste unstructured invoice text here...                                                      | |
| |                                                                                              | |
| | [ Extract Data ]                                                                             | |
| +----------------------------------------------------------------------------------------------+ |
+--------------------------------------------------------------------------------------------------+
```

---

### 3.2 Mobile Stacked Wireframe (`375px`)

```
+------------------------------------+
| [LOGO] Invoice Scanner  [Showcase] |
+------------------------------------+
| SAMPLES:                           |
| [<] [Sample A] [Sample B] [>]     |
+------------------------------------+
| DOCUMENT VIEWER (Pinch & Zoom)     |
| +--------------------------------+ |
| |  APEX SYSTEMS LTD              | |
| |  +--------------------------+  | |
| |  | [SVG Bounding Box]       |  | |
| |  +--------------------------+  | |
| |  Invoice #: INV-2026-0847   | |
| +--------------------------------+ |
+------------------------------------+
| EXTRACTION DATA PANEL              |
|                                    |
| HEADER FIELDS (Tap to highlight)   |
| - Invoice #: INV-2026-0847         |
| - Date: 15 July 2026               |
| - Vendor: Apex Systems Ltd         |
|                                    |
| LINE ITEMS                         |
| - Server Maintenance  2x @ £800    |
| - SSL Certificate     1x @ £150    |
|                                    |
| TOTALS                             |
| - Subtotal: GBP 2,450.00           |
| - VAT (20%): GBP 490.00            |
| - Grand Total: GBP 2,940.00        |
|                                    |
| VALIDATION                         |
| [✓ Pass] Line Items Sum = Subtotal |
| [✓ Pass] Tax = 20% of Subtotal     |
|                                    |
| [ Export JSON ]   [ Export CSV ]   |
+------------------------------------+
| FREE-TEXT AI SANDBOX               |
| [ Textarea Input ]                 |
| [ Extract Data ]                   |
+------------------------------------+
```

---

## 4. UI Alignment & Consistency Matrix

| Element | User-Flows.md | Screen-Specs.md | Visual-Guidelines.md | UI-Layouts.md |
| :--- | :--- | :--- | :--- | :--- |
| **Document Viewer** | Journey 1 & 2 SVG Overlay | Component C-04 Spec | Bounding Box Tokens (`#3B82F6`) | Left 50% Sticky Region |
| **Extraction Panel**| Journeys 1-4 | Component C-05 Cards | Slate-50 Background (`#F8FAFC`) | Right 50% Scrollable Region |
| **Validation Checks**| Error Auditing Journey 2 | Component C-05d Spec | Emerald Pass / Red Fail Badges | Bottom Card in Extraction Panel|
| **Export Toolbar** | Data Export Journey 4 | Component C-05e Spec | Secondary Outline Buttons | Bottom Toolbar in Panel |
| **Free-Text Sandbox**| AI Sandbox Journey 3 | Component C-06 - C-09 | Inter Input & JetBrains JSON | Full-width Section Below Workspace|
