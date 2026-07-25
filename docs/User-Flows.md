# User Flows Specification: Invoice Scanner Demo

- **Project**: Invoice Scanner Demo (`document.availlogic.com`)
- **Product Category**: Intelligent Document Processing (IDP) / Document AI Showcase
- **Version**: 1.0.0
- **Status**: Approved & Implementation-Ready

---

## 1. Overview

### 1.1 Product Goals
The **Invoice Scanner Demo** provides an interactive, zero-setup showcase of AvailLogic's AI-powered Document Processing. Its key UX objectives are:
1. **Instant Proof of Value**: Deliver clear extraction results and visual field origin verification within 5 seconds of interaction.
2. **Transparent "X-Ray Vision"**: Bidirectionally synchronize extracted data field hover/tap events with semi-transparent SVG bounding box overlays on source document images.
3. **Automated Auditability**: Clearly communicate rule validation checks (Subtotal, Tax, Grand Total, Date sequence) with immediate pass/fail visual feedback.
4. **Interactive AI Sandbox**: Allow visitors to evaluate live unstructured text extraction powered by LLM processing.
5. **Frictionless Export**: Provide single-click client-side JSON and CSV downloads.

### 1.2 Primary User Personas

| Persona | Role | Primary Need in Demo | Key Touchpoint |
| :--- | :--- | :--- | :--- |
| **Sarah Jenkins** | AP Lead | Rapid verification of invoice line items and totals | Bounding box hover highlights & CSV export |
| **Marcus Vance** | Finance Director | Automated detection of vendor math errors | Sample D (Invoice with Errors) validation checks |
| **David Chen** | Supply Chain Manager | Handling multi-currency purchase orders & varied formats | Sample C (International PO) header & item tables |
| **Elena Rostova** | Enterprise Systems Evaluator | Testing real-time AI extraction on raw invoice text | Live Free-Text AI Extraction Sandbox |

### 1.3 System Entry Points
- **Primary Web Entry**: `https://document.availlogic.com` (Direct URL / Marketing referral link).
- **AvailLogic Navigation Link**: Header logo link connecting back to `https://availlogic.com`.
- **Deep Links & State**: Default initial state automatically loads **Sample A (UK Business Invoice)**.

---

## 2. Global Navigation & Architecture

```mermaid
flowchart TD
    Start([Visitor lands on document.availlogic.com]) --> LoadApp[App Initializes & Loads Default Sample A]
    
    subgraph TopBarNavigation [Header Navigation]
        LoadApp --> LogoClick[Click AvailLogic Logo] --> ExtSite[Navigate to availlogic.com]
    end

    subgraph MainWorkspace [Main Demo Workspace]
        LoadApp --> SelectSample{Select Sample Card}
        SelectSample -->|Sample A| LoadSampleA[Load UK Invoice + 1.2s Simulated Delay]
        SelectSample -->|Sample B| LoadSampleB[Load Retail Receipt + 1.2s Simulated Delay]
        SelectSample -->|Sample C| LoadSampleC[Load International PO + 1.2s Simulated Delay]
        SelectSample -->|Sample D| LoadSampleD[Load Error Invoice + 1.2s Simulated Delay]

        LoadSampleA --> RenderPanel[Render Extraction Panel & Viewer]
        LoadSampleB --> RenderPanel
        LoadSampleC --> RenderPanel
        LoadSampleD --> RenderPanel

        RenderPanel --> FieldInteraction{User Interacts with Extracted Field}
        FieldInteraction -->|Desktop Hover| ShowSVGBox[SVG Bounding Box Fades In on Image]
        FieldInteraction -->|Mobile Tap| ToggleSVGBox[Toggle Active SVG Bounding Box]

        RenderPanel --> ExportAction{Click Export Button}
        ExportAction -->|Export JSON| DownloadJSON[Client-side Download .json]
        ExportAction -->|Export CSV| DownloadCSV[Client-side Download .csv]
    end

    subgraph LiveSandbox [Free-Text AI Sandbox Section]
        LoadApp --> InputText[User Pastes Invoice Text]
        InputText --> ClickExtract[Click 'Extract Data']
        ClickExtract --> APIRequest{POST /api/extract}
        APIRequest -->|Success 200| DisplayLiveResult[Render Live JSON & Extraction Cards]
        APIRequest -->|Rate Limit 429| ShowRateLimitBanner[Render Rate Limit Notice 15 req/hr]
        APIRequest -->|Error 500| ShowErrorBanner[Render System Error Banner]
    end
```

---

## 3. Detailed User Journeys

### 3.1 Journey 1: Sample Selection & Bounding Box Exploration

#### Overview
- **User Objective**: Explore pre-computed document extractions and visually verify field origins on source document images.
- **Starting Point**: Main Demo Workspace (`document.availlogic.com`).
- **Trigger**: User clicks a Sample Document Card or hovers over an extraction field.

#### Sequential Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Visitor / Evaluator
    participant UI as Demo Interface
    participant State as Application State
    participant SVG as Document Viewer Overlay

    User->>UI: Selects Sample Card (e.g., Sample A / B / C)
    UI->>State: Set active sample ID
    UI->>UI: Show 1.2s simulated analysis spinner ("Analysing document...")
    State-->>UI: Populate Header, Line Items, Totals, and Validation Cards
    UI->>UI: Render document image in left viewer container
    
    alt Desktop Mouse Interaction
        User->>UI: Hovers mouse over field (e.g., Invoice Number)
        UI->>SVG: Trigger SVG bounding box fade-in (150ms)
        SVG-->>User: Display semi-transparent blue fill & solid blue border overlay
        User->>UI: Moves mouse away from field
        UI->>SVG: Trigger SVG bounding box fade-out
    else Mobile Touch Interaction
        User->>UI: Taps field row (e.g., Subtotal Amount)
        UI->>SVG: Highlight target SVG bounding box overlay
        User->>UI: Taps a different field row (e.g., Vendor Name)
        UI->>SVG: Deactivate previous box and highlight new target SVG box
    end
```

#### Decision Points & Recovery
- **Decision**: Switching between sample cards while an item is highlighted immediately clears active SVG overlays and resets the extraction panel to the new sample.
- **Cancellation**: Moving mouse away (desktop) or tapping empty space (mobile) deselects the active bounding box.

---

### 3.2 Journey 2: Exception & Math Error Auditing (Sample D)

#### Overview
- **User Objective**: Verify how Document AI flags vendor calculation errors before automated payment processing.
- **Starting Point**: Sample Selector bar.
- **Trigger**: Click "Sample D: Invoice with Errors".

#### Sequential Flow

```mermaid
flowchart TD
    A[User clicks 'Sample D: Invoice with Errors'] --> B[Show 1.2s simulated analysis state]
    B --> C[Render Creative Design Studio Invoice Image]
    C --> D[Populate Extraction Data Panel]
    D --> E[Scroll to / View 'Validation Checks' Card]
    E --> F{Rule Evaluation Results}
    F -->|Tax Check| G[Display Emerald Pass ✓ 'Tax Calculation Correct']
    F -->|Subtotal Check| H[Display Red Fail ✕ 'Line Items Sum Equals Subtotal']
    H --> I[Render Variance Detail Badge: 'Expected 2,750.00, found 2,000.00']
    I --> J[User hovers / taps Subtotal or Line Items to inspect variance on invoice]
    J --> K[User verifies vendor error visual proof on document image]
```

#### Validation & Error Handling
- **Pass Badge**: Emerald-500 badge (`✓ Pass`).
- **Fail Badge**: Red-500 badge (`✕ Fail`) with exact variance detail string.
- **Auditing Value**: Proves that the Document AI does not blindly accept vendor totals, but cross-calculates line items independently.

---

### 3.3 Journey 3: Live Free-Text AI Extraction Sandbox

#### Overview
- **User Objective**: Test real-time structured AI extraction by pasting custom unstructured invoice text.
- **Starting Point**: Free-Text AI Sandbox section below the main workspace.
- **Trigger**: User pastes text into textarea and clicks "Extract Data".

#### Sequential Flow

```mermaid
flowchart TD
    Start[User scrolls to Free-Text AI Extraction Section] --> FocusInput[Focus multi-line text input box]
    FocusInput --> PasteText[Paste invoice text]
    PasteText --> CheckEmpty{Is input empty?}
    CheckEmpty -->|Yes| DisableBtn[Keep 'Extract Data' button disabled]
    CheckEmpty -->|No| EnableBtn[Enable 'Extract Data' button]
    EnableBtn --> ClickExtract[User clicks 'Extract Data']
    
    ClickExtract --> ShowSpinner[Display inline button loading spinner & disable input]
    ShowSpinner --> SendAPI[Send POST /api/extract payload { text }]
    
    SendAPI --> Response{API Response Status}
    
    Response -->|200 OK| RenderResult[Render Extracted Header, Items, Totals & Validation Checks]
    RenderResult --> SmoothScroll[Smooth scroll output into view]
    
    Response -->|429 Rate Limit| Show429[Render Rate Limit Alert Banner: 15 req/hr ceiling]
    Show429 --> Countdown[Display try-again recommendation text]
    
    Response -->|500 / Network Error| Show500[Render Service Error Alert Banner]
    Show500 --> Retry[User can edit text and retry request]
```

#### Exception & Error States
- **Rate Limit (HTTP 429)**: Display warning banner: `"You've reached the demo extraction limit (15 reqs/hr). Please try again later."`
- **Network Failure**: Display error notification with explicit retry prompt. Input text is retained in the textarea so the user does not lose pasted content.

---

### 3.4 Journey 4: Single-Click Data Export

#### Overview
- **User Objective**: Export structured document extraction data for downstream spreadsheet or database processing.
- **Starting Point**: Extraction Panel bottom toolbar.
- **Trigger**: User clicks "Export JSON" or "Export CSV".

#### Sequential Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User / Bookkeeper
    participant UI as Extraction Panel
    participant Client as Client Browser Blob Engine

    User->>UI: Clicks "Export JSON"
    UI->>Client: Serialize active ExtractionResult object to JSON (2-space indent)
    Client-->>User: Instant download 'invoice-extraction-INV-2026-0847.json'
    
    User->>UI: Clicks "Export CSV"
    UI->>Client: Format Header Metadata & Line Item rows into CSV schema
    Client-->>User: Instant download 'invoice-extraction-INV-2026-0847.csv'
```

#### Specification Rules
- **Pure Client-Side**: No server requests or temporary cloud storage required for file generation.
- **Filename Convention**: `invoice-extraction-[DOCUMENT_ID].[json|csv]`.

---

### 3.5 Journey 5: Mobile & Touch Viewport Experience

#### Overview
- **User Objective**: Evaluate demo features on mobile smartphones or small tablet screens.
- **Starting Point**: Mobile web browser (`< 768px`).

#### Sequential Flow
1. User opens `document.availlogic.com` on a mobile device.
2. Layout renders as a **single-column stacked view**:
   - **Top Sticky Region**: Document Viewer with pinch-and-zoom controls.
   - **Bottom Region**: Scrollable Extraction Panel cards.
3. User taps a Sample Card from the horizontally scrollable selector bar.
4. Document loads with simulated delay.
5. User taps field row "VAT (20%): GBP 490" in the extraction panel.
6. Mobile interface smooth-scrolls or brings document viewer into focus, displaying the highlighted SVG bounding box.
7. User taps a different field row to switch focus, or taps outside to clear highlight.

---

## 4. Navigation & State Matrix

| Current State | User Action | Target State | Visual Feedback |
| :--- | :--- | :--- | :--- |
| Any Sample Loaded | Click Sample Card (A/B/C/D) | New Sample Loading | 1.2s simulated spinner overlay ("Analysing document...") |
| Sample Loaded | Hover Field Row (Desktop) | Active Field Highlighted | SVG bounding box 150ms fade-in, field row left blue border |
| Sample Loaded | Unhover Field Row (Desktop) | Default Viewer State | SVG bounding box fade-out, field row border resets |
| Sample Loaded | Tap Field Row (Mobile) | Active Field Toggled | SVG bounding box toggled on document viewer |
| Sample Loaded | Click "Export JSON" | Download Initiated | Instant browser file download (`.json`) |
| Sample Loaded | Click "Export CSV" | Download Initiated | Instant browser file download (`.csv`) |
| Free-Text Idle | Paste text & click Extract | Sandbox API Pending | Button spinner, input disabled |
| Sandbox Pending | API returns HTTP 200 | Sandbox Populated | Extracted fields render below sandbox |
| Sandbox Pending | API returns HTTP 429 | Sandbox Rate Limited | Yellow/Amber rate limit alert banner |

---

## 5. Summary of UX Principles Applied
- **Zero Friction**: No sign-up, no login, instant static pre-computed sample extractions.
- **Clarity over Complexity**: Clear separation between source document image, extracted data, and automated math rules.
- **Bidirectional Traceability**: Data and visual bounding boxes are linked 1:1 to establish trust in Document AI.
