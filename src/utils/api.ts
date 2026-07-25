import { ExtractionResult, ExtractApiResponse } from '../types';

export class RateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RateLimitError';
  }
}

export async function extractFreeText(text: string): Promise<ExtractionResult> {
  const response = await fetch('/api/extract', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({ text }),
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
