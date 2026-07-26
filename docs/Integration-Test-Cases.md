# Integration Test Cases Specification: Invoice Scanner Demo

- **Application**: Invoice Scanner Demo (`document.availlogic.com`)
- **Version**: 1.0.0
- **Audience**: QA Engineering, Backend Engineers, Cloudflare Serverless Developers
- **Status**: Implementation-Ready QA Specification

---

## 1. Overview & Integration Scope

This document defines the integration test suite for the **Invoice Scanner Demo**. It validates interactions across system boundaries, including:
1. **Frontend ↔ Edge API Function Contract**: `POST /api/extract` request/response contracts matching `API_Spec.md`.
2. **Cloudflare Middleware ↔ KV Rate Limiting**: `functions/api/_middleware.ts` tracking IP request limits via `RATE_LIMIT_KV`.
3. **Edge Proxy ↔ Anthropic Claude API**: LLM prompt formatting, payload transformation, and external service failure resilience.
4. **Data Schema Integrity**: Static sample data consistency between `sampleExtractions.ts` and runtime models.

---

## 2. API Contract Verification (`IT-API`)

### Target Endpoint: `POST /api/extract`

#### Test Case ID: `IT-API-001`
- **Target Boundary**: Frontend Client `api.ts` ↔ Cloudflare Pages Function `/api/extract`
- **Preconditions**: Serverless edge environment initialized with mock Anthropic API handler.
- **Trigger**: Send `POST /api/extract` request with payload:
  ```json
  {
    "text": "INVOICE\nVendor: Apex Systems Ltd\nInvoice #: INV-2026-0847\nDate: 15 July 2026\nDue Date: 15 August 2026\nLine Items:\n1. Server Maintenance - 2 x GBP 800.00 = GBP 1600.00\nSubtotal: GBP 1600.00\nVAT (20%): GBP 320.00\nTotal: GBP 1920.00"
  }
  ```
- **Contract Verification**:
  - Response HTTP Status: `200 OK`.
  - Header: `Content-Type: application/json`.
  - Body asserts strict `ExtractionResult` JSON structure:
    - `headerFields` array contains items with `fieldName`, `value`, `confidence` (number $0.0 - 1.0$).
    - `lineItems` array contains items with `description`, `quantity`, `unitPrice`, `amount`.
    - `totals` object contains `subtotal`, `taxRate`, `taxAmount`, `total`.
    - `validationResults` array contains 5 rule result objects.
- **Priority**: Critical

#### Test Case ID: `IT-API-002`
- **Target Boundary**: Payload Validation in `/api/extract`
- **Preconditions**: Edge API endpoint active.
- **Trigger**: Send `POST /api/extract` with invalid body scenarios:
  1. Scenario A: Empty body `{}`.
  2. Scenario B: Text shorter than 10 characters `{"text": "Short"}`.
  3. Scenario C: Non-JSON body `"text=hello"`.
- **Contract Verification**:
  - Response HTTP Status: `400 Bad Request`.
  - Body payload:
    ```json
    {
      "error": "InvalidInput",
      "message": "The 'text' field is required and must contain between 10 and 10,000 characters."
    }
    ```
- **Priority**: High

---

## 3. Rate Limiting & Cloudflare KV Integration (`IT-RATELIMIT`)

### Target Middleware: `functions/api/_middleware.ts` & `RATE_LIMIT_KV`

#### Test Case ID: `IT-RATELIMIT-001`
- **Target Boundary**: Middleware IP Detection & Timestamp Array Push
- **Preconditions**: Fresh KV namespace (`RATE_LIMIT_KV`) instance without existing rate limit key for client IP `203.0.113.195`.
- **Trigger**: Send `POST /api/extract` with header `CF-Connecting-IP: 203.0.113.195`.
- **Contract Verification**:
  - KV key created: `rate:203.0.113.195`.
  - Value stored as JSON array containing 1 timestamp `[1721865000000]`.
  - Key TTL set to `3600` seconds (1 hour).
  - Response HTTP Status: `200 OK`.
- **Priority**: Critical

#### Test Case ID: `IT-RATELIMIT-002`
- **Target Boundary**: Rate Limit Ceiling Enforcement (Sliding Window Log)
- **Preconditions**: KV key `rate:203.0.113.195` contains `RATE_LIMIT_MAX` valid timestamps within the last 3600000 ms.
- **Trigger**: Send additional `POST /api/extract` request from IP `203.0.113.195`.
- **Contract Verification**:
  - Middleware aborts execution without calling LLM API.
  - KV `put` is NOT executed (array does not grow).
  - Response HTTP Status: `429 Too Many Requests`.
  - Response Headers:
    - `Retry-After: <calculated_seconds>`
    - `X-RateLimit-Limit: 10`
    - `X-RateLimit-Remaining: 0`
  - Response Body:
    ```json
    {
      "error": "RateLimitExceeded",
      "message": "You've reached the demo extraction limit (10 reqs/hr). Please try again later.",
      "limit": 10,
      "remaining": 0,
      "resetInSeconds": 1850
    }
    ```
- **Priority**: Critical

#### Test Case ID: `IT-RATELIMIT-003`
- **Target Boundary**: Per-Request Expired Timestamp Cleanup (Sliding 1-Hour Window)
- **Preconditions**: KV key `rate:203.0.113.195` contains timestamps older than 3600000 ms alongside active timestamps.
- **Trigger**: Send `POST /api/extract` from IP `203.0.113.195`.
- **Contract Verification**:
  - Middleware filters out timestamps where `now - ts >= 3600000`.
  - Expired timestamps are removed, new timestamp is pushed, and filtered array is saved back to KV.
  - Response HTTP Status: `200 OK`.
- **Priority**: High

---

## 4. Service-to-Service LLM Proxy Integration (`IT-LLM`)

### Target External Integration: Cloudflare Function ↔ Anthropic Messages API

#### Test Case ID: `IT-LLM-001`
- **Target Boundary**: Anthropic API Request Payload Construction
- **Preconditions**: `LLM_API_KEY` configured in environment bindings.
- **Trigger**: `POST /api/extract` receives valid text.
- **Contract Verification**:
  - Function constructs outgoing request to `https://api.anthropic.com/v1/messages`.
  - Request Headers include:
    - `x-api-key: [LLM_API_KEY]`
    - `anthropic-version: 2023-06-01`
    - `content-type: application/json`
  - Request Body includes:
    - `model: "claude-3-5-sonnet-20241022"`
    - `max_tokens: 2048`
    - `system`: System prompt specifying exact output schema.
- **Priority**: Critical

#### Test Case ID: `IT-LLM-002`
- **Target Boundary**: LLM API Error Handling & Failure Resilience (HTTP 500)
- **Preconditions**: Anthropic API mock configured to return HTTP `500 Internal Server Error` or network timeout.
- **Trigger**: `POST /api/extract` invoked by client.
- **Contract Verification**:
  - Function catches upstream failure gracefully.
  - Returns HTTP Status `500 Internal Server Error`.
  - Body payload:
    ```json
    {
      "error": "ExtractionFailed",
      "message": "Failed to process text extraction via AI provider. Please try again later."
    }
    ```
  - Client interface catches error and presents user-friendly error banner without breaking React application state.
- **Priority**: High

#### Test Case ID: `IT-LLM-003`
- **Target Boundary**: Malformed LLM Response JSON Fallback Parsing
- **Preconditions**: Anthropic API mock returns HTTP 200 with raw text containing markdown block wrappers (e.g. ```json { ... } ```).
- **Trigger**: Function receives raw response.
- **Contract Verification**:
  - Function executes fallback regex cleanup removing Markdown block code fences before parsing JSON.
  - Successfully returns structured `ExtractionResult` object to client.
- **Priority**: High

---

## 5. Static Pre-computed Data & Client Integrations (`IT-STATIC`)

### Target Modules: `sampleDocuments.ts`, `sampleExtractions.ts`, `exportUtils.ts`

#### Test Case ID: `IT-STATIC-001`
- **Target Boundary**: Static Sample Bounding Box Coordinate Validation
- **Preconditions**: `sampleBoundingBoxes.ts` data loaded into test environment.
- **Trigger**: Iterate across all bounding box tuples for Samples A, B, C, and D.
- **Contract Verification**:
  - Every bounding box tuple satisfies:
    $$0 \le x \le 100, \quad 0 \le y \le 100, \quad 0 < \text{width} \le 100, \quad 0 < \text{height} \le 100$$
    $$x + \text{width} \le 100, \quad y + \text{height} \le 100$$
- **Priority**: Critical

#### Test Case ID: `IT-STATIC-002`
- **Target Boundary**: Static Extraction Financial Totals Integrity
- **Preconditions**: `sampleExtractions.ts` loaded.
- **Trigger**: Execute validation calculations on static payloads for Samples A, B, and C.
- **Contract Verification**:
  - Sample A, B, C: `sum(lineItems.amount) === totals.subtotal`.
  - Sample A, B, C: `totals.subtotal + totals.taxAmount === totals.total`.
  - Sample D (Error Invoice): `sum(lineItems.amount) !== totals.subtotal` (specifically, line items sum = 2750.00, reported subtotal = 2000.00).
- **Priority**: Critical

---

## 6. Failure Handling & Partial Failure Resilience Matrix

| Failure Mode | Trigger Condition | System Behavior | Recovery Mechanism |
| :--- | :--- | :--- | :--- |
| **Rate Limit Exceeded** | > 15 reqs/hr from single IP | HTTP 429 returned immediately by middleware. | Counter resets automatically after 3600s TTL. |
| **LLM Provider Timeout** | Anthropic API response time > 10s | Edge function aborts fetch and returns HTTP 500. | Client enables user retry button with retained textarea text. |
| **Invalid JSON Output** | LLM returns unparseable text | Regex fallback cleanup attempts extraction; returns 500 if unparseable. | User can re-submit request. |
| **Missing Image Asset** | Image file 404 in `/public/samples/` | Document viewer renders fallback error placeholder box. | User can select alternative sample card. |
