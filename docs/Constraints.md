# Project Constraints: Invoice Scanner Demo

## Technology Constraints
- **Core Stack**: HTML, CSS, JavaScript / TypeScript.
- **Frontend Framework**: React built with Vite.
- **Styling Framework**: Tailwind CSS.
- **Color Palette & Theme**:
  - Light mode only.
  - Background: White (`#FFFFFF`), Panel fill: Slate-50 (`#F8FAFC`), Text: Slate-800 (`#1E293B`).
  - Primary Accent: Blue-700 (`#1D4ED8`).
  - Bounding Box Highlight: Blue-100 (`#DBEAFE`) fill with Blue-500 (`#3B82F6`) border.
  - Validation Indicators: Emerald-500 (`#10B981`) for pass, Red-500 (`#EF4444`) for fail.
- **Typography**: Inter for main UI elements; JetBrains Mono for extracted values, codes, and JSON previews.
- **Language & Runtime**: TypeScript with Node.js 20.x environment.
- **Edge Backend Functions**: Cloudflare Pages Functions in TypeScript.

## Platform Constraints
- **Multi-Device & Responsive Support**:
  - **Desktop (`>= 1024px`)**: 50/50 split side-by-side layout; mouse hover triggers SVG bounding box highlights.
  - **Tablet (`768px - 1023px`)**: Side-by-side adaptive layout with touch-friendly targets.
  - **Mobile (`< 768px`)**: Stacked single-column layout; document viewer on top with pinch/zoom support, extraction panel below, tap-to-toggle bounding box interaction.
- **Cross-Browser Compatibility**: Support Chrome, Safari, Firefox, and Edge across iOS, Android, macOS, and Windows.

## Infrastructure Constraints
- **Hosting & Subdomain**: Cloudflare Pages deployed under `document.availlogic.com`.
- **Edge API Function**: `functions/api/extract.ts` handling POST requests for free-text AI extraction.
- **Rate Limiting KV**: Cloudflare KV namespace `RATE_LIMIT_KV` for tracking IP-based extraction limits.
- **Vector & AI Services**: Cloudflare Workers AI (`AI` binding) and Vectorize index (`demo-document-vectors`).
- **LLM Integration**: Anthropic API (`https://api.anthropic.com/v1/messages` using `claude-3-5-sonnet-20241022`).
- **Configuration Management**: Non-secret variables in `wrangler.toml`; `LLM_API_KEY` configured securely via Cloudflare Dashboard / `wrangler secret`.

## Security Constraints
- **Rate Limiting**: Restrict free-text extraction to a maximum of 15 requests per hour per IP address.
- **Secrets Management**: Secrets such as `LLM_API_KEY` must never be hardcoded, logged, or exposed in client bundles or public git repositories.

## Performance Constraints
- **Sample Document Response**: Instant response for static sample documents by utilizing pre-computed extraction results and percentage-based bounding box coordinates, featuring a brief (1–2s) simulated delay for visual effect.

## Coding Constraints
- **Development Methodology**: Strict Test-Driven Development (TDD) - failing tests must be written and executed prior to implementation code.
- **Unit & Integration Testing**: Coverage for document metadata, extraction schema integrity, bounding box percentage ranges (0–100%), CSV/JSON export utilities, and Cloudflare Pages Function endpoints.
- **End-to-End (E2E) Testing**: Comprehensive Playwright test suite verifying desktop, tablet, and mobile layouts, sample selection, bounding box toggling, validation error handling (Sample D), free text extraction, and export features.

## Known Assumptions
- Bounding box coordinates are stored as responsive percentages (`x%`, `y%`, `width%`, `height%`) to adapt dynamically to varying display dimensions.
- Sample Document D intentionally contains a subtotal calculation error to demonstrate automated validation failure catching.
- Phase 1 strictly processes single-page documents; multi-page invoice extraction is deferred.

## Explicit Non-Goals
- Full SaaS multi-tenant document processing system.
- Marketing Call-To-Action (CTA) elements, lead forms, or sales calendars.
- Uploading and parsing custom user image/PDF files on the serverless edge in Phase 1 (custom image upload is prioritized for Phase 2).
