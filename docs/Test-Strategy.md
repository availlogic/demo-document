# Test Strategy Specification: Invoice Scanner Demo

- **Application**: Invoice Scanner Demo (`document.availlogic.com`)
- **Version**: 1.0.0
- **Audience**: QA Engineering, Software Architects, TDD Coding Agents
- **Status**: Implementation-Ready QA Specification

---

## 1. Executive Summary & Purpose

This **Test Strategy Specification** establishes the quality assurance framework, test levels, automation guidelines, risk prioritization matrix, and quality gates for the **Invoice Scanner Demo**. It provides a deterministic foundation for Test-Driven Development (TDD) and automated test suite construction across unit, integration, and end-to-end (E2E) testing layers.

The strategy prioritizes **explainable visual AI transparency** (SVG bounding box overlays), **financial data calculation accuracy** (mathematical audit rules), **edge function reliability** (Anthropic Claude 3.5 Sonnet proxy), and **IP rate-limiting enforcement** (Cloudflare KV).

---

## 2. Test Levels & Scope Definition

```
                       ┌─────────────────────────┐
                       │   End-to-End (Playwright)│  - Multi-device viewport journeys
                       ├─────────────────────────┤  - User flows & visual overlays
                      │   Integration (Vitest)  │  - API contracts & KV rate limits
                     ├───────────────────────────┤  - Pre-computed vs live extraction
                    │      Unit Tests (Vitest)   │  - Validation engine rules
                   └─────────────────────────────┘  - Export utilities & schema parsing
```

### 2.1 Unit Testing Level
- **Scope**: Pure logic functions, data transformers, validation rule calculators, and UI component state behaviors in isolation.
- **Key Modules**:
  - `validationEngine.ts`: Deterministic evaluation of Rules 1–5 (Subtotal sum, Tax rate %, Total sum, Date sequence, Required fields).
  - `exportUtils.ts`: Client-side Blob creation, JSON formatting, CSV row escaping.
  - `sampleDocuments.ts` & `sampleBoundingBoxes.ts`: Data structure completeness, normalized percentage range verification ($0\% \le x, y, w, h \le 100\%$).
- **Execution Target**: Vitest runner, execution time $< 50\text{ms}$ per test.
- **Code Generation Rule**: Scope definition only in this document; executable test code generated in separate TDD step.

### 2.2 Integration Testing Level
- **Scope**: System boundaries, edge serverless functions (`functions/api/extract.ts`), global middleware (`functions/api/_middleware.ts`), external LLM API contract mocking, and Cloudflare KV (`RATE_LIMIT_KV`) rate limiting.
- **Key Scenarios**:
  - `POST /api/extract` request validation, header resolution (`CF-Connecting-IP`), and JSON response schema enforcement.
  - Rate-limit counter incrementing, 15 req/hr ceiling enforcement, and HTTP status `429` payload assertions.
  - Anthropic Claude 3.5 Sonnet payload construction and failure fallback (HTTP 500 handling).

### 2.3 System Testing Level
- **Scope**: Cross-component state propagation, UI render performance, responsive viewport layout rules, and simulated latency execution.
- **Key Scenarios**:
  - Sample document card selection triggering 1.2s simulated analysis state and extraction panel re-render.
  - Bidirectional field hover/tap state syncing between `ExtractionPanel` and `DocumentViewer` SVG layer.
  - Multi-device responsive breakdown (Desktop 50/50 split vs Mobile single-column stacked layout).

### 2.4 End-to-End (E2E) Testing Level
- **Scope**: Real browser automation validating complete user journeys from initial page load to data export and free-text extraction sandbox execution.
- **Tooling**: Playwright test framework targeting Chrome, Safari (WebKit), and Firefox across Desktop, Tablet, and Mobile viewports.

---

## 3. Coverage Model & Risk-Based Prioritization

### 3.1 Feature Coverage Mapping (PRD Alignment)

| PRD Section | Feature Module | Testing Level | Priority | Critical Path |
| :--- | :--- | :--- | :--- | :--- |
| **FR-3** | Sample Document Selector | Functional / E2E | High | Yes |
| **FR-4** | Document Viewer & SVG Bounding Box Engine | Functional / E2E | Critical | Yes |
| **FR-5** | Extraction Panel (Header, Items, Totals) | Functional / Unit | Critical | Yes |
| **FR-6** | Automated Validation Engine (Rules 1-5) | Unit / Functional | Critical | Yes |
| **FR-6.6**| Variance Error Detection (Sample D) | Functional / E2E | High | Yes |
| **FR-7** | Free-Text AI Extraction Sandbox | Integration / E2E | High | Yes |
| **FR-7.5**| IP Rate Limiting (15 req/hr limit) | Integration / E2E | Critical | Yes |
| **FR-8** | Data Export Utilities (JSON / CSV) | Unit / E2E | Medium | No |
| **NFR-2** | Multi-Device Responsiveness (Desktop/Tablet/Mobile)| E2E | High | Yes |

### 3.2 Risk Matrix

```
       HIGH IMPACT  ┌───────────────────────────┬───────────────────────────┐
                    │  [RISK 2] SVG Bounding    │  [RISK 1] Rate Limit      │
                    │   Box Coordinate Drift    │   Bypass / Over-billing   │
                    ├───────────────────────────┼───────────────────────────┤
                    │  [RISK 4] Invalid JSON    │  [RISK 3] Math Validation │
                    │   from Live LLM Proxy     │   Engine False Pass       │
       LOW IMPACT   └───────────────────────────┴───────────────────────────┘
                                LOW LIKELIHOOD              HIGH LIKELIHOOD
```

#### Risk Mitigation Controls:
1. **Risk 1 (Rate Limit Bypass)**: Comprehensive integration test suite validating Cloudflare KV key TTL, IP header extraction order, and 15 req/hr ceiling.
2. **Risk 2 (SVG Coordinate Drift)**: Automated Playwright visual and bounding box assertions enforcing normalized percentage coordinate mapping across screen resizes.
3. **Risk 3 (Validation Engine False Pass)**: Unit test suite covering edge cases (zero tax, multi-item rounding deltas, negative variance, date sequence edge cases).
4. **Risk 4 (Invalid LLM JSON Output)**: System prompt strictness validation, schema validation layer, and fallback error banner handling in `FreeTextExtractor`.

---

## 4. Automation Strategy & TDD Workflow

### 4.1 Automated vs. Manual Testing Breakdown

- **100% Automated**:
  - Unit tests for validation engine, export generators, data schema parsing.
  - Integration tests for `/api/extract` contract, rate limit middleware, and error codes (400, 429, 500).
  - Playwright E2E tests for sample loading, hover SVG overlay, mobile tap toggles, and JSON/CSV downloads.
- **Manual Verification**:
  - Visual design token alignment audit against `Visual-Guidelines.md` (color contrast, typography font family loading).
  - Real mobile device touch responsiveness validation on physical iOS/Android browsers.

### 4.2 TDD Alignment Guidance for Coding Agents

Coding agents MUST execute development in strict adherence to the Red-Green-Refactor cycle:

```mermaid
flowchart LR
    Red[1. Write Failing Test] --> Green[2. Write Minimal Code] --> Refactor[3. Refactor & Clean] --> Red
```

1. **Phase 1 (Red)**: Write unit/integration test assertions defining expected module behavior. Run `npm run test` to confirm test fails for expected reasons.
2. **Phase 2 (Green)**: Implement the simplest production code required to satisfy the test contract. Re-run tests to confirm pass.
3. **Phase 3 (Refactor)**: Optimize code structure, ensure strict TypeScript typing, enforce design tokens, and confirm zero regression.

---

## 5. Quality Gates & Release Readiness

### 5.1 Phase Entry & Exit Criteria

| Phase Gate | Entry Criteria | Exit Criteria |
| :--- | :--- | :--- |
| **Unit Testing Gate** | Source code compile clean; TypeScript zero errors (`tsc --noEmit`). | 100% Unit test pass rate; >95% statement coverage on `utils/`. |
| **Integration Gate** | Edge function handler `functions/api/extract.ts` deployed/stubbed. | 100% API contract pass; KV rate limit HTTP 429 verified. |
| **E2E Testing Gate** | Application build succeeds (`npm run build`). | 100% Playwright test pass across Desktop, Tablet, & Mobile profiles. |
| **Release Readiness**| All automated gates green; zero Critical/High bugs open. | Automated production deploy approval to Cloudflare Pages. |

---

## 6. Upstream Specification Issue Log

During cross-domain verification across `PRD.md`, `User-Flows.md`, `Screen-Specs.md`, `Visual-Guidelines.md`, `UI-Layouts.md`, `Architecture.md`, `API_Spec.md`, and `Database.md`, the following upstream specification inconsistencies were identified and resolved within this QA suite:

| Issue ID | Upstream Documents | Severity | Description & Resolution |
| :--- | :--- | :--- | :--- |
| **ISSUE-01** | `PRD.md` (FR-7.1) vs `API_Spec.md` (3.1.2) | **MEDIUM** | **Free-Text Input Character Limit Discrepancy**: PRD & Screen-Specs state max 4,000 characters, whereas API Spec states max 10,000 characters. **Resolution**: API validation tests enforce 10 to 10,000 char contract limits; UI test cases check soft warning at 4,000 characters. |
| **ISSUE-02** | `PRD.md` (FR-7.5) vs `API_Spec.md` (2.2) | **LOW** | **Rate Limit Error Payload Detail**: PRD defines simple error string `"You've reached the demo extraction limit (15 reqs/hr). Please try again later."`, whereas API Spec adds `limit`, `remaining`, `resetInSeconds` fields. **Resolution**: Integration tests assert both response body properties and header `X-RateLimit-*` attributes. |
| **ISSUE-03** | `Architecture.md` (2) vs `PRD.md` (6) | **LOW** | **Vectorize Index Scope in Phase 1**: Architecture includes Cloudflare Vectorize binding `demo-document-vectors`, but Phase 1 product scope is stateless without user document indexing. **Resolution**: Test cases focus on core extraction and rate limiting without requiring active Vectorize initialization in test environments. |

---

## 7. Document Traceability Matrix

| QA Document | Primary Source Document | Target Artifact / Execution Scope |
| :--- | :--- | :--- |
| `Test-Strategy.md` | `Architecture.md` & `PRD.md` | Quality gates, risk matrix, TDD workflow |
| `Functional-Test-Cases.md` | `Screen-Specs.md` & `Visual-Guidelines.md` | UI component states, field interactions, export actions |
| `Integration-Test-Cases.md` | `API_Spec.md` & `Database.md` | `POST /api/extract`, KV rate limiting, schema contracts |
| `E2E-Test-Scenarios.md` | `User-Flows.md` & `UI-Layouts.md` | Multi-step viewport user journeys & responsiveness |
| `Acceptance-Criteria.md` | `PRD.md` | Given-When-Then criteria & Definition of Done |
