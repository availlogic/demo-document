import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FreeTextExtractor } from '../../src/components/FreeTextExtractor';
import * as apiModule from '../../src/utils/api';

describe('FreeTextExtractor Integration', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders input area and placeholder text', () => {
    render(<FreeTextExtractor />);
    expect(screen.getByText(/Free-Text AI Extraction Sandbox/i)).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Extract Data/i })).toBeInTheDocument();
  });

  it('displays extracted results when Extract Data is clicked', async () => {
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

    vi.spyOn(apiModule, 'extractFreeText').mockResolvedValueOnce(mockExtractionResult);

    render(<FreeTextExtractor />);
    const button = screen.getByRole('button', { name: /Extract Data/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText('INV-LIVE-99')).toBeInTheDocument();
      expect(screen.getByText('Cloud Consulting')).toBeInTheDocument();
    });
  });

  it('displays rate limit error banner when API throws RateLimitError', async () => {
    vi.spyOn(apiModule, 'extractFreeText').mockRejectedValueOnce(
      new apiModule.RateLimitError("You've reached the demo extraction limit (15 reqs/hr). Please try again later.")
    );

    render(<FreeTextExtractor />);
    const button = screen.getByRole('button', { name: /Extract Data/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Rate Limit Exceeded/i)).toBeInTheDocument();
    });
  });
});
