import { describe, it, expect, vi, beforeEach } from 'vitest';
import { onRequestPost as extractOnRequestPost } from '../../functions/api/extract';
import { onRequest as middlewareOnRequest } from '../../functions/api/_middleware';

describe('Cloudflare Functions - extract.ts', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('should fallback to mock extraction when LLM_API_KEY is not provided', async () => {
    const request = new Request('http://localhost/api/extract', {
      method: 'POST',
      body: JSON.stringify({ text: 'Sample invoice text with minimum length' }),
      headers: { 'Content-Type': 'application/json' },
    });

    const response = await extractOnRequestPost({ request, env: {} });
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.documentId).toContain('live-extract-');
  });

  it('should use LLM_API_KEY, LLM_BASE_URL, and LLM_MODEL_NAME when configured in env', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          content: [
            {
              text: JSON.stringify({
                documentId: 'custom-llm-123',
                headerFields: [],
                lineItems: [],
                totals: { subtotal: 0, taxRate: 0, taxAmount: 0, total: 0 },
                validationResults: [],
              }),
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );
    vi.stubGlobal('fetch', mockFetch);

    const request = new Request('http://localhost/api/extract', {
      method: 'POST',
      body: JSON.stringify({ text: 'Valid invoice text for extraction test' }),
      headers: { 'Content-Type': 'application/json' },
    });

    const env = {
      LLM_API_KEY: 'test-key-123',
      LLM_BASE_URL: 'https://api.minimaxi.com/anthropic/v1/messages',
      LLM_MODEL_NAME: 'MiniMax-M3',
    };

    const response = await extractOnRequestPost({ request, env });
    expect(response.status).toBe(200);

    expect(mockFetch).toHaveBeenCalledWith(
      'https://api.minimaxi.com/anthropic/v1/messages',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'x-api-key': 'test-key-123',
        }),
        body: expect.stringContaining('"model":"MiniMax-M3"'),
      })
    );

    const data = await response.json();
    expect(data.documentId).toBe('custom-llm-123');
  });
});

describe('Cloudflare Functions - _middleware.ts', () => {
  it('should use RATE_LIMIT_MAX from env to enforce rate limiting', async () => {
    const store = new Map<string, string>();
    const mockKv = {
      get: vi.fn(async (key: string) => store.get(key) || null),
      put: vi.fn(async (key: string, value: string) => {
        store.set(key, value);
      }),
    };

    const clientIp = '192.168.1.100';
    const hourTimestamp = Math.floor(Date.now() / 3600000);
    const kvKey = `ratelimit:${clientIp}:${hourTimestamp}`;
    // Pre-populate KV with count = 10
    store.set(kvKey, JSON.stringify({ count: 10, lastRequest: Date.now() }));

    const request = new Request('http://localhost/api/extract', {
      method: 'POST',
      headers: { 'CF-Connecting-IP': clientIp },
    });

    const next = vi.fn().mockResolvedValue(new Response('OK', { status: 200 }));

    const response = await middlewareOnRequest({
      request,
      env: {
        RATE_LIMIT_KV: mockKv,
        RATE_LIMIT_MAX: '10',
      },
      next,
    });

    expect(response.status).toBe(429);
    const body = await response.json();
    expect(body.error).toBe('RateLimitExceeded');
    expect(body.limit).toBe(10);
    expect(response.headers.get('X-RateLimit-Limit')).toBe('10');
    expect(next).not.toHaveBeenCalled();
  });
});
