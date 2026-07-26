# API Specification Document: Invoice Scanner Demo

- **Application Title**: Invoice Scanner Demo (`document.availlogic.com`)
- **Version**: 1.0.0
- **Base Endpoint**: `https://document.availlogic.com/api`
- **Protocol**: HTTPS / RESTful JSON
- **Runtime**: Cloudflare Pages Functions (Edge Serverless Runtime)

---

## 1. Overview

The Invoice Scanner Demo backend exposes lightweight serverless edge API routes for free-text AI extraction and rate-limiting enforcement. 

Static pre-computed sample documents are served client-side from static JSON bundles without making external backend calls. Live free-text extractions are processed by `POST /api/extract`, which invokes Anthropic Claude 3.5 Sonnet to perform zero-shot structured data extraction.

---

## 2. Global Middleware & Rate Limiting

### 2.1 Middleware Execution (`functions/api/_middleware.ts`)
All requests targeting `/api/*` pass through the Cloudflare Pages Functions middleware.

- **Rate Limit Key**: `rate:{client_ip}`
- **Rate Limit Window**: 1 hour (3600000 ms) sliding window.
- **Maximum Limit**: Configurable via `RATE_LIMIT_MAX` environment variable (defaults to `10` requests per hour per client IP, enforced via `RATE_LIMIT_KV`).
- **IP Detection**: Exclusively reads `CF-Connecting-IP` HTTP request header (fallback to `127.0.0.1` if absent). `X-Forwarded-For` is explicitly ignored to prevent IP spoofing.

### 2.2 Rate Limit Exceeded Response (`HTTP 429`)
If active requests in the sliding 1-hour window reach or exceed `RATE_LIMIT_MAX`, the middleware immediately aborts processing and returns HTTP 429:

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json
Retry-After: 1850
X-RateLimit-Limit: 10
X-RateLimit-Remaining: 0

{
  "error": "RateLimitExceeded",
  "message": "You've reached the demo extraction limit (10 reqs/hr). Please try again later.",
  "limit": 10,
  "remaining": 0,
  "resetInSeconds": 1850
}
```

---

## 3. Endpoints

### 3.1 Extract Structured Data from Unstructured Text

- **Endpoint**: `/api/extract`
- **HTTP Method**: `POST`
- **Content-Type**: `application/json`
- **Authentication**: None (Public Demo, protected via IP Rate Limiting).

#### 3.1.1 Request Headers
| Header Name | Type | Mandatory | Value / Description |
| :--- | :--- | :--- | :--- |
| `Content-Type` | String | Yes | Must be `application/json` |
| `Accept` | String | No | Recommended `application/json` |

#### 3.1.2 Request Body Schema
```json
{
  "text": "string (Required. Minimum 10 chars, maximum 10,000 chars)"
}
```

##### Example Request Body:
```json
{
  "text": "INVOICE\nVendor: Apex Systems Ltd\n123 Innovation Way, London, EC1A 1BB\nInvoice #: INV-2026-0847\nInvoice Date: 15 July 2026\nDue Date: 15 August 2026\n\nLine Items:\n1. Server Maintenance - 2 x GBP 800.00 = GBP 1,600.00\n2. SSL Certificate Renewal - 1 x GBP 150.00 = GBP 150.00\n\nSubtotal: GBP 1,750.00\nVAT (20%): GBP 350.00\nTotal Amount Due: GBP 2,100.00"
}
```

---

#### 3.1.3 Response Definitions

##### 200 OK (Successful Extraction)
Returns structured extraction payload matching the `ExtractionResult` contract.

```json
{
  "documentId": "live-extract-1721865000",
  "headerFields": [
    {
      "fieldName": "Invoice Number",
      "value": "INV-2026-0847",
      "confidence": 0.98
    },
    {
      "fieldName": "Invoice Date",
      "value": "15 July 2026",
      "confidence": 0.96
    },
    {
      "fieldName": "Due Date",
      "value": "15 August 2026",
      "confidence": 0.95
    },
    {
      "fieldName": "Vendor Name",
      "value": "Apex Systems Ltd",
      "confidence": 0.94
    },
    {
      "fieldName": "Vendor Address",
      "value": "123 Innovation Way, London, EC1A 1BB",
      "confidence": 0.91
    },
    {
      "fieldName": "Currency",
      "value": "GBP",
      "confidence": 0.99
    }
  ],
  "lineItems": [
    {
      "description": "Server Maintenance",
      "quantity": 2,
      "unitPrice": 800.00,
      "amount": 1600.00
    },
    {
      "description": "SSL Certificate Renewal",
      "quantity": 1,
      "unitPrice": 150.00,
      "amount": 150.00
    }
  ],
  "totals": {
    "subtotal": 1750.00,
    "taxRate": 0.20,
    "taxAmount": 350.00,
    "total": 2100.00
  },
  "validationResults": [
    {
      "rule": "Line items sum equals subtotal",
      "passed": true,
      "details": "1,750.00 = 1,750.00"
    },
    {
      "rule": "Tax calculation correct",
      "passed": true,
      "details": "350.00 = 20% of 1,750.00"
    },
    {
      "rule": "Total equals subtotal plus tax",
      "passed": true,
      "details": "2,100.00 = 1,750.00 + 350.00"
    },
    {
      "rule": "Invoice date precedes due date",
      "passed": true,
      "details": "15 July 2026 <= 15 August 2026"
    },
    {
      "rule": "Required fields present",
      "passed": true,
      "details": "Invoice Number, Date, Vendor, and Total present"
    }
  ]
}
```

##### 400 Bad Request
Returned when input validation fails (e.g. empty or invalid request body).

```json
{
  "error": "InvalidInput",
  "message": "The 'text' field is required and must contain between 10 and 10,000 characters."
}
```

##### 429 Too Many Requests
Returned when IP rate limit is exceeded.

```json
{
  "error": "RateLimitExceeded",
  "message": "You've reached the demo extraction limit (15 reqs/hr). Please try again later."
}
```

##### 500 Internal Server Error
Returned when the LLM provider fails, times out, or returns an unparseable response.

```json
{
  "error": "ExtractionFailed",
  "message": "Failed to process text extraction via AI provider. Please try again later."
}
```

---

## 4. LLM Prompting & System Instruction Specification

When processing `POST /api/extract`, the edge function constructs an API request payload to the Anthropic Messages API (`https://api.anthropic.com/v1/messages`) using model `claude-3-5-sonnet-20241022`.

### 4.1 System Prompt Definition

```text
You are an expert Document AI data extraction engine.

Your task is to parse unstructured business document text (invoices, receipts, purchase orders) and return structured JSON matching the exact schema below.

REQUIREMENTS:
1. Header Fields: Extract key metadata (Invoice Number, Invoice Date, Due Date, Vendor Name, Vendor Address, Customer Name, Currency, Payment Terms). Assign a confidence score between 0.0 and 1.0.
2. Line Items: Extract description, quantity (number), unitPrice (number), and amount (number).
3. Totals: Extract subtotal (number), taxRate (decimal, e.g. 0.20 for 20%), taxAmount (number), and total (number).
4. Validation Checks: Perform 5 mathematical checks:
   - Line items sum equals subtotal
   - Tax calculation is correct (taxAmount == subtotal * taxRate)
   - Total equals subtotal + taxAmount
   - Invoice date precedes or equals due date
   - Required fields present (Invoice #, Date, Vendor, Total)
5. Return ONLY a valid JSON object without any Markdown block wrappers, commentary, or conversational filler.

OUTPUT SCHEMA:
{
  "headerFields": [
    { "fieldName": "string", "value": "string", "confidence": number }
  ],
  "lineItems": [
    { "description": "string", "quantity": number, "unitPrice": number, "amount": number }
  ],
  "totals": {
    "subtotal": number,
    "taxRate": number,
    "taxAmount": number,
    "total": number
  },
  "validationResults": [
    { "rule": "string", "passed": boolean, "details": "string" }
  ]
}
```

---

## 5. Client Integration Interface (`src/utils/api.ts`)

```typescript
import { ExtractionResult } from '../types';

export async function extractFromText(text: string): Promise<ExtractionResult> {
  const response = await fetch('/api/extract', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });

  if (response.status === 429) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Rate limit exceeded');
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Extraction request failed');
  }

  return response.json();
}
```
