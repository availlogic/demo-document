# Visual Guidelines & Design System: Invoice Scanner Demo

- **Project**: Invoice Scanner Demo (`document.availlogic.com`)
- **Product Category**: Intelligent Document Processing (IDP) / Document AI Showcase
- **Version**: 1.0.0
- **Status**: Approved & Implementation-Ready

---

## 1. Design Philosophy

The visual design system of the **Invoice Scanner Demo** communicates **precision, clarity, and enterprise trust**. Designed specifically for financial, accounting, and supply chain stakeholders, the interface enforces a strict **Light Mode aesthetic** that mirrors modern financial operations software (e.g., Stripe, Ramp, Xero).

### Core Design Principles
1. **Light Mode Financial Aesthetic**: Clean white backgrounds, subtle slate surfaces, crisp navy/blue accents, and high-contrast typography.
2. **Visual Transparency**: Semi-transparent blue SVG overlays ("X-Ray Vision") map extracted fields directly to source documents with smooth 150ms transitions.
3. **High Information Density**: Compact, scannable data grids using tabular monospace typography for numerical figures.
4. **Zero Distraction / Zero Dark Patterns**: No sales popups, lead capture modals, floating marketing badges, or intrusive CTAs.

---

## 2. Colour System (Design Tokens)

### 2.1 Core Palette Tokens

```
┌────────────────────────────────────────────────────────────────────────┐
│  Primary Blue      Secondary Blue    Surface White     Panel Slate     │
│  #1D4ED8 (Blue-700)#3B82F6 (Blue-500)#FFFFFF           #F8FAFC (Slate-50)│
├────────────────────────────────────────────────────────────────────────┤
│  Pass Emerald      Fail Red          Warning Amber     Text Primary    │
│  #10B981 (Emerald) #EF4444 (Red-500) #F59E0B (Amber)   #1E293B (Slate-800)│
└────────────────────────────────────────────────────────────────────────┘
```

| Token Name | Hex Code | Tailwind Equivalent | Usage / Application |
| :--- | :--- | :--- | :--- |
| `color-primary` | `#1D4ED8` | `blue-700` | Primary buttons, active state borders, primary brand accents |
| `color-primary-hover` | `#1E40AF` | `blue-800` | Primary button hover state |
| `color-primary-light` | `#EFF6FF` | `blue-50` | Interactive field hover background |
| `color-bounding-stroke`| `#3B82F6` | `blue-500` | SVG bounding box border (`2px solid`) |
| `color-bounding-fill` | `rgba(59, 130, 246, 0.15)` | Custom | SVG bounding box semi-transparent fill |
| `color-bg-app` | `#FFFFFF` | `white` | Application canvas background |
| `color-surface-panel` | `#F8FAFC` | `slate-50` | Card & panel background containers |
| `color-border-subtle` | `#E2E8F0` | `slate-200` | Container borders, card dividers, table grid lines |
| `color-text-primary` | `#1E293B` | `slate-800` | Main headings, extracted data values, primary text |
| `color-text-muted` | `#64748B` | `slate-500` | Field labels, secondary descriptions, metadata |
| `color-pass` | `#10B981` | `emerald-500` | Validation check pass icon & badge text |
| `color-pass-bg` | `#ECFDF5` | `emerald-50` | Validation pass badge background |
| `color-fail` | `#EF4444` | `red-500` | Validation check fail icon & badge text |
| `color-fail-bg` | `#FEF2F2` | `red-50` | Validation fail badge background & error alert fill |
| `color-warn` | `#F59E0B` | `amber-500` | Warning icon & rate limit alert border |
| `color-warn-bg` | `#FFFBEB` | `amber-50` | Rate limit alert banner background |

---

## 3. Typography System

The application uses a dual font strategy: **Inter** for clean UI readability and controls, and **JetBrains Mono** for financial data, currency figures, line items, and JSON output.

### 3.1 Font Families
- **Primary Sans**: `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Monospace Data**: `"JetBrains Mono", Menlo, Monaco, Consolas, "Courier New", monospace`

### 3.2 Type Hierarchy

| Scale Level | Font Family | Size | Weight | Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Heading 1** | Inter | `24px (1.5rem)` | Bold (700) | `1.25` | Page title ("Invoice Scanner") |
| **Heading 2** | Inter | `18px (1.125rem)`| SemiBold (600)| `1.3` | Card section titles ("Extracted Data", "Validation Checks") |
| **Heading 3** | Inter | `14px (0.875rem)`| SemiBold (600)| `1.4` | Component sub-headings, table headers |
| **Body UI** | Inter | `14px (0.875rem)`| Regular (400) | `1.5` | Intro banner text, descriptions, labels |
| **Body Muted** | Inter | `12px (0.75rem)` | Regular (400) | `1.5` | Secondary metadata, field key labels |
| **Data Monospace**| JetBrains Mono| `13px (0.8125rem)`| Medium (500) | `1.4` | Invoice numbers, dates, line item descriptions |
| **Numeric Value** | JetBrains Mono| `14px (0.875rem)`| SemiBold (600)| `1.4` | Subtotal, Tax Amount, Line Item Amounts (tabular numbers) |
| **Grand Total** | JetBrains Mono| `18px (1.125rem)`| Bold (700) | `1.3` | Grand Total figure (Blue-700 `#1D4ED8`) |
| **Badge Text** | Inter | `11px (0.6875rem)`| SemiBold (600)| `1.2` | Pass/Fail badges, Confidence score badges |

---

## 4. Spacing & Layout Grid (8pt System)

All layout dimensions, paddings, margins, and component heights adhere strictly to an **8pt spatial scale** (with 4px sub-steps for tight borders/badges).

### 4.1 Spatial Tokens
- `space-1`: `4px` (Badge padding, icon-text gap)
- `space-2`: `8px` (Row vertical gap, inline button gap)
- `space-3`: `12px` (Card inner padding tight, table cell padding)
- `space-4`: `16px` (Standard card padding, component margins)
- `space-6`: `24px` (Section gaps, container padding)
- `space-8`: `32px` (Major layout grid gaps)
- `space-12`: `48px` (Hero banner top/bottom separation)

### 4.2 Grid Breakpoints
- **Mobile (`sm`)**: `< 768px` (Single column layout)
- **Tablet (`md`)**: `768px - 1023px` (Adaptive 50/50 split with enlarged touch spacing)
- **Desktop (`lg`)**: `>= 1024px` (Side-by-side 50/50 split container, max-width `1440px`)

---

## 5. Component Style Specifications

### 5.1 Buttons & Controls

#### Primary Button ("Extract Data")
- Background: `#1D4ED8` (Blue-700)
- Text: `#FFFFFF`, Inter SemiBold `14px`
- Border Radius: `6px`
- Height: `40px`
- Hover: Background `#1E40AF` (Blue-800)
- Focus: `ring-2 ring-blue-500 ring-offset-2`
- Disabled: Background `#94A3B8` (Slate-400), cursor `not-allowed`

#### Secondary / Export Buttons ("Export JSON", "Export CSV")
- Background: `#FFFFFF`
- Border: `1px solid #CBD5E1` (Slate-300)
- Text: `#1E293B` (Slate-800), Inter Medium `13px`
- Border Radius: `6px`
- Height: `36px`
- Hover: Background `#F1F5F9` (Slate-100), Border `#94A3B8`

---

### 5.2 Sample Document Selector Cards
- Base Container: `#F8FAFC` (Slate-50), Border `1px solid #E2E8F0`, Radius `8px`, Padding `12px 16px`.
- Hover State: Border `#60A5FA` (Blue-400), Background `#F0F9FF`.
- Active State: Background `#FFFFFF`, Border `2px solid #1D4ED8` (Blue-700), Shadow `0 1px 3px rgba(29, 78, 216, 0.1)`, Indicator badge `"Active"`.

---

### 5.3 Interactive Extracted Field Rows
- Default State: Transparent background, padding `8px 12px`, border-left `3px solid transparent`.
- Hover / Focused State: Background `#EFF6FF` (Blue-50), border-left `3px solid #1D4ED8` (Blue-700), transition `150ms ease-in-out`.
- Label: Inter `12px` Slate-500 (`#64748B`).
- Value: JetBrains Mono `13px` Slate-800 (`#1E293B`).

---

### 5.4 SVG Bounding Box Overlays
- SVG Rectangle: `<rect>` rendered in SVG overlay layer aligned over document image.
- Fill: `rgba(59, 130, 246, 0.15)`
- Stroke: `#3B82F6` (Blue-500)
- Stroke Width: `2px`
- Corner Radius: `rx="4" ry="4"`
- CSS Animation: `opacity 150ms ease-in-out` (fades from `0` to `1` on active hover/tap).

---

### 5.5 Audit & Validation Badges

#### Pass Badge (`✓ Pass`)
- Background: `#ECFDF5` (Emerald-50)
- Border: `1px solid #A7F3D0` (Emerald-200)
- Text Color: `#047857` (Emerald-700), Inter SemiBold `11px`
- Icon: Emerald-500 checkmark SVG (`14x14px`)

#### Fail Badge (`✕ Fail`)
- Background: `#FEF2F2` (Red-50)
- Border: `1px solid #FECACA` (Red-200)
- Text Color: `#B91C1C` (Red-700), Inter SemiBold `11px`
- Icon: Red-500 cross SVG (`14x14px`)

---

## 6. Accessibility & Contrast Guidelines (WCAG 2.1 AA)

- **Color Contrast Ratios**:
  - Main text (`#1E293B` on `#FFFFFF`): Contrast ratio **13.4:1** (Exceeds AA 4.5:1 requirement).
  - Primary button (`#FFFFFF` text on `#1D4ED8`): Contrast ratio **7.1:1** (Exceeds AA 4.5:1 requirement).
  - Muted labels (`#64748B` on `#F8FAFC`): Contrast ratio **4.9:1** (Passes AA requirement).
  - Pass badge text (`#047857` on `#ECFDF5`): Contrast ratio **5.2:1** (Passes AA requirement).
- **Touch Targets**: All interactive buttons, sample cards, export pills, and field touch rows maintain a minimum target area of **44x44px** on touch devices.
- **Focus Rings**: All keyboard-interactive elements display a high-contrast focus outline (`ring-2 ring-blue-500 ring-offset-2`) when navigated via `Tab`.
