import { ExtractionResult, ExtractApiResponse } from '../types';

export class RateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RateLimitError';
  }
}

export interface ExtractParams {
  text?: string;
  image?: string;
  mediaType?: string;
}

export async function extractInvoiceData(params: ExtractParams): Promise<ExtractionResult> {
  const response = await fetch('/api/extract', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(params),
  });

  if (response.status === 429) {
    const errorData: ExtractApiResponse = await response.json().catch(() => ({}));
    throw new RateLimitError(
      errorData.message || "You've reached the demo extraction limit (15 reqs/hr). Please try again later."
    );
  }

  if (!response.ok) {
    const errorData: ExtractApiResponse = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Extraction failed with status ${response.status}`);
  }

  const data: ExtractionResult = await response.json();
  return data;
}

export async function extractFreeText(text: string): Promise<ExtractionResult> {
  return extractInvoiceData({ text });
}

