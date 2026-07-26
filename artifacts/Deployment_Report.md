# Deployment Report: Invoice Scanner Demo (`document.availlogic.com`)

- **Project**: Invoice Scanner Demo
- **Subdomain**: `document.availlogic.com`
- **Target Platform**: Cloudflare Pages & Cloudflare Pages Functions
- **Runtime Environment**: Node.js 20.x Compatible Edge Serverless

---

## 1. Project Overview

The Invoice Scanner Demo application (`document.availlogic.com`) is deployed as a zero-server static Single Page Application (SPA) hosted on Cloudflare Pages CDN with serverless edge functions handling live LLM extraction requests and IP-based rate limiting.

---

## 2. Environment Requirements

| Environment Component | Specification | Description / Notes |
| :--- | :--- | :--- |
| **Node.js Runtime** | `>= 18.0.0` (Recommended 20.x) | Required for build scripts and local dev server. |
| **Package Manager** | `npm >= 9.0.0` | Dependency resolution and script execution. |
| **Cloudflare Account** | Cloudflare Pages Enabled | Platform hosting environment. |
| **Cloudflare KV Namespace** | `RATE_LIMIT_KV` | Key-Value namespace storing IP request counts for rate limiting. |
| **Cloudflare Vectorize** | `demo-document-vectors` | Vector index for document embeddings. |

---

## 3. Required Environment Variables

| Variable Name | Environment Scope | Mandatory | Description |
| :--- | :--- | :--- | :--- |
| `ANTHROPIC_API_KEY` | Serverless Function (Secrets) | Optional (Recommended for Production) | API key for Anthropic Claude 3.5 Sonnet zero-shot extraction. When omitted in dev mode, a mock fallback extractor is used. |

---

## 4. Local Development Setup

```bash
# 1. Clone repository
git clone https://github.com/availlogic/demo-document.git
cd demo-document

# 2. Install node dependencies
npm install

# 3. Start local development server
npm run dev

# 4. (Optional) Run Cloudflare Pages local emulator with Functions & KV
npx wrangler pages dev . --kv=RATE_LIMIT_KV
```

---

## 5. Build & Validation Instructions

```bash
# Type check TypeScript codebase
npm run check

# Run Vitest unit and integration test suite
npm test

# Run Playwright E2E browser automation scenarios
npm run test:e2e

# Compile production bundle to dist/
npm run build
```

---

## 6. Cloudflare Pages Production Deployment

### Option A: Automatic Git Integration (Recommended)
1. Navigate to **Cloudflare Dashboard** -> **Workers & Pages** -> **Create Application** -> **Pages** -> **Connect to Git**.
2. Select the repository `availlogic/demo-document`.
3. Configure Build Settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
4. Add Environment Variable / Secret:
   - Key: `ANTHROPIC_API_KEY`
   - Value: `<your-anthropic-api-key>`
5. Bind KV Namespace:
   - Settings -> Functions -> KV Namespace Bindings:
   - Binding Name: `RATE_LIMIT_KV` -> Select `demo_rate_limit_kv_id`.
6. Click **Save and Deploy**.

### Option B: Direct CLI Deployment (Wrangler)
```bash
# Build production bundle
npm run build

# Deploy via Wrangler CLI
npx wrangler pages deploy dist --project-name=document-availlogic-demo
```

---

## 7. Rollback & Operational Verification

### Rollback Procedure
1. Go to Cloudflare Dashboard -> **Pages** -> `document-availlogic-demo` -> **Deployments**.
2. Find the previous stable deployment hash.
3. Click the options menu (`...`) and select **Rollback to this deployment**.

### Backup & Security Strategy
- **Zero Server-Side Persistence**: The application stores zero persistent user data. KV keys expire automatically after 1 hour (TTL: 3600s).
- **IP Rate Limiting**: Enforces strict sliding window IP rate limiting (configurable via `RATE_LIMIT_MAX`) to safeguard LLM API quotas.
