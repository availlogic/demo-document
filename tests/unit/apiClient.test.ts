import { describe, it, expect, vi, beforeEach } from 'vitest';
import { extractFreeText, extractInvoiceData } from '../../src/utils/api';

describe('src/utils/api.ts - client API wrapper', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('should call /api/extract with text payload for extractFreeText', async () => {
    const mockResult = { documentId: 'test-123', headerFields: [], lineItems: [], totals: {}, validationResults: [] };
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockResult), { status: 200, headers: { 'Content-Type': 'application/json' } })
    );
    vi.stubGlobal('fetch', mockFetch);

    const result = await extractFreeText('Sample invoice text for testing');
    expect(result.documentId).toBe('test-123');
    expect(mockFetch).toHaveBeenCalledWith(
      '/api/extract',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ text: 'Sample invoice text for testing' }),
      })
    );
  });

  it('should call /api/extract with image and mediaType for extractInvoiceData', async () => {
    const mockResult = { documentId: 'img-123', headerFields: [], lineItems: [], totals: {}, validationResults: [] };
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockResult), { status: 200, headers: { 'Content-Type': 'application/json' } })
    );
    vi.stubGlobal('fetch', mockFetch);

    const result = await extractInvoiceData({ image: 'base64str', mediaType: 'image/png' });
    expect(result.documentId).toBe('img-123');
    expect(mockFetch).toHaveBeenCalledWith(
      '/api/extract',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ image: 'base64str', mediaType: 'image/png' }),
      })
    );
  });
});
