import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FreeTextExtractor } from '../../src/components/FreeTextExtractor';
import * as apiModule from '../../src/utils/api';

describe('FreeTextExtractor Integration', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders tab buttons for Image Upload and Free-Text modes', () => {
    render(<FreeTextExtractor />);
    expect(screen.getByRole('button', { name: /Invoice Image Upload/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Free-Text Sandbox/i })).toBeInTheDocument();
  });

  it('switches between Image Upload and Free-Text tabs', () => {
    render(<FreeTextExtractor />);
    const freeTextTab = screen.getByRole('button', { name: /Free-Text Sandbox/i });
    fireEvent.click(freeTextTab);

    expect(screen.getByRole('textbox')).toBeInTheDocument();

    const imageTab = screen.getByRole('button', { name: /Invoice Image Upload/i });
    fireEvent.click(imageTab);

    expect(screen.getByText(/Upload Invoice Image/i)).toBeInTheDocument();
  });

  it('loads cached image from localStorage on mount', () => {
    const fakeCached = {
      dataUrl: 'data:image/png;base64,fakecachedbase64',
      mediaType: 'image/png',
      fileName: 'cached-invoice.png',
    };
    localStorage.setItem('cached_invoice_image', JSON.stringify(fakeCached));

    render(<FreeTextExtractor />);
    expect(screen.getByAltText(/Cached Invoice Preview/i)).toBeInTheDocument();
  });

  it('handles image extraction when Extract Image Data is clicked', async () => {
    const fakeCached = {
      dataUrl: 'data:image/png;base64,fakecachedbase64',
      mediaType: 'image/png',
      fileName: 'cached-invoice.png',
    };
    localStorage.setItem('cached_invoice_image', JSON.stringify(fakeCached));

    const mockExtractionResult = {
      documentId: 'img-extract-999',
      headerFields: [
        { id: 'h1', fieldName: 'Invoice Number', value: 'INV-IMG-999', confidence: 0.98 },
      ],
      lineItems: [],
      totals: { subtotal: 100, taxRate: 0.2, taxAmount: 20, total: 120 },
      validationResults: [],
    };

    const spy = vi.spyOn(apiModule, 'extractInvoiceData').mockResolvedValueOnce(mockExtractionResult);

    render(<FreeTextExtractor />);
    const extractBtn = screen.getByRole('button', { name: /Extract Image Data/i });
    fireEvent.click(extractBtn);

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(expect.objectContaining({
        image: expect.stringContaining('fakecachedbase64'),
        mediaType: 'image/png',
      }));
      expect(screen.getByText('INV-IMG-999')).toBeInTheDocument();
      expect(screen.getByText(/Export JSON/i)).toBeInTheDocument();
      expect(screen.getByText(/Export CSV/i)).toBeInTheDocument();
    });
  });

  it('displays extracted results when Extract Data is clicked in Free-Text mode', async () => {
    const mockExtractionResult = {
      documentId: 'live-extract-100',
      headerFields: [
        { id: 'h1', fieldName: 'Invoice Number', value: 'INV-LIVE-99', confidence: 0.98 },
      ],
      lineItems: [
        { id: 'l1', description: 'Cloud Consulting', quantity: 1, unitPrice: 500, amount: 500 },
      ],
      totals: {
        subtotal: 500,
        taxRate: 0.20,
        taxAmount: 100,
        total: 600,
      },
      validationResults: [
        { id: 'v1', rule: 'Line Items Sum Equals Subtotal', passed: true, details: '500.00 = 500.00' },
      ],
    };

    vi.spyOn(apiModule, 'extractInvoiceData').mockResolvedValueOnce(mockExtractionResult);

    render(<FreeTextExtractor />);
    const freeTextTab = screen.getByRole('button', { name: /Free-Text Sandbox/i });
    fireEvent.click(freeTextTab);

    const button = screen.getByRole('button', { name: /Extract Data/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText('INV-LIVE-99')).toBeInTheDocument();
      expect(screen.getByText('Cloud Consulting')).toBeInTheDocument();
      expect(screen.getByText(/Export JSON/i)).toBeInTheDocument();
      expect(screen.getByText(/Export CSV/i)).toBeInTheDocument();
    });
  });

  it('displays rate limit error banner when API throws RateLimitError', async () => {
    vi.spyOn(apiModule, 'extractInvoiceData').mockRejectedValueOnce(
      new apiModule.RateLimitError("You've reached the demo extraction limit (15 reqs/hr). Please try again later.")
    );

    render(<FreeTextExtractor />);
    const freeTextTab = screen.getByRole('button', { name: /Free-Text Sandbox/i });
    fireEvent.click(freeTextTab);

    const button = screen.getByRole('button', { name: /Extract Data/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Rate Limit Exceeded/i)).toBeInTheDocument();
    });
  });
});
