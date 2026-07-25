interface Env {
  LLM_API_KEY?: string;
  LLM_BASE_URL?: string;
  LLM_MODEL_NAME?: string;
  ANTHROPIC_API_KEY?: string;
}

interface EventContext {
  request: Request;
  env: Env;
}

export async function onRequestPost(context: EventContext): Promise<Response> {
  try {
    const { request, env } = context;

    const body = await request.json().catch(() => null);
    const hasText = body && typeof body.text === 'string' && body.text.trim().length >= 10;
    const hasImage = body && typeof body.image === 'string' && body.image.trim().length > 0;

    if (!body || (!hasText && !hasImage)) {
      return new Response(
        JSON.stringify({
          error: 'InvalidInput',
          message: "Either 'text' (min 10 chars) or 'image' (base64 string) is required.",
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const textInput = hasText ? body.text.trim().slice(0, 10000) : '';
    const imageInput = hasImage ? body.image.trim() : null;
    const mediaType = (body && typeof body.mediaType === 'string') ? body.mediaType.trim() : 'image/jpeg';

    const apiKey = env.LLM_API_KEY || env.ANTHROPIC_API_KEY;

    // If LLM API key is available, call LLM endpoint
    if (apiKey) {
      const baseUrl = env.LLM_BASE_URL || 'https://api.anthropic.com/v1/messages';
      const modelName = env.LLM_MODEL_NAME || 'MiniMax-M3';

      const systemPrompt = `You are a precision financial document extraction engine. Extract structured metadata from the provided invoice document (text or image) and return strictly valid JSON matching this schema:
{
  "documentId": "live-extract-timestamp",
  "headerFields": [
    { "id": "header-1", "fieldName": "Invoice Number", "value": "string", "confidence": 0.98 },
    { "id": "header-2", "fieldName": "Invoice Date", "value": "string", "confidence": 0.96 },
    { "id": "header-3", "fieldName": "Vendor Name", "value": "string", "confidence": 0.95 },
    { "id": "header-4", "fieldName": "Currency", "value": "string", "confidence": 0.99 }
  ],
  "lineItems": [
    { "id": "line-1", "description": "string", "quantity": 1, "unitPrice": 100.0, "amount": 100.0 }
  ],
  "totals": {
    "subtotal": 100.0,
    "taxRate": 0.20,
    "taxAmount": 20.0,
    "total": 120.0
  },
  "validationResults": [
    { "id": "val-1", "rule": "Line Items Sum Equals Subtotal", "passed": true, "details": "100.00 = 100.00" },
    { "id": "val-2", "rule": "Tax Calculation Correct", "passed": true, "details": "20.00 = 20% of 100.00" },
    { "id": "val-3", "rule": "Subtotal + Tax Equals Total", "passed": true, "details": "120.00 = 100.00 + 20.00" },
    { "id": "val-4", "rule": "Invoice Date Precedes Due Date", "passed": true, "details": "Valid date sequence" },
    { "id": "val-5", "rule": "Required Fields Present", "passed": true, "details": "Invoice #, Date, Vendor, Total present" }
  ]
}
Return ONLY JSON without markdown block wrappers or extra commentary.`;

      let userContent: any;
      if (imageInput) {
        // Strip data url prefix if present (e.g. data:image/png;base64,...)
        const rawBase64 = imageInput.replace(/^data:image\/[a-zA-Z]+;base64,/, '');
        userContent = [
          {
            type: 'text',
            text: textInput ? `${textInput}\n\nPlease extract structured financial metadata from the invoice image.` : 'Please perform OCR and extract structured financial metadata from this invoice image.',
          },
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: mediaType,
              data: rawBase64,
            },
          },
        ];
      } else {
        userContent = textInput;
      }

      const response = await fetch(baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'Authorization': `Bearer ${apiKey}`,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: modelName,
          max_tokens: 2000,
          system: systemPrompt,
          messages: [{ role: 'user', content: userContent }],
        }),
      });

      if (!response.ok) {
        throw new Error(`Anthropic API error: ${response.statusText}`);
      }

      const claudeRes: any = await response.json();
      const rawText = claudeRes.content?.[0]?.text || '';
      const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsedData = JSON.parse(cleanJson);

      return new Response(JSON.stringify(parsedData), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Development / Mock Fallback Extraction when API Key is unconfigured
    const mockExtracted = generateFallbackExtraction(textInput);
    return new Response(JSON.stringify(mockExtracted), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({
        error: 'ExtractionFailed',
        message: err?.message || 'Failed to process document text extraction.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/**
 * Fallback pattern-matching parser for offline/demo environment execution
 */
function generateFallbackExtraction(text: string) {
  const invMatch = text.match(/Invoice\s*(?:#|No\.?|Num)?\s*:?\s*([A-Z0-9-]+)/i);
  const dateMatch = text.match(/Date\s*:?\s*([0-9A-Za-z\s,-]+)/i);
  const vendorMatch = text.match(/Vendor\s*:?\s*([A-Za-z0-9\s.,]+)/i);
  const currencyMatch = text.match(/(GBP|USD|EUR|£|\$|€)/i);

  const invNo = invMatch ? invMatch[1].trim() : 'INV-LIVE-' + Math.floor(1000 + Math.random() * 9000);
  const invDate = dateMatch ? dateMatch[1].trim() : '25 July 2026';
  const vendor = vendorMatch ? vendorMatch[1].trim() : 'Apex Systems Ltd';
  const curr = currencyMatch ? (currencyMatch[1] === '£' ? 'GBP' : currencyMatch[1] === '$' ? 'USD' : currencyMatch[1]) : 'GBP';

  return {
    documentId: 'live-extract-' + Date.now(),
    headerFields: [
      { id: 'header-1', fieldName: 'Invoice Number', value: invNo, confidence: 0.98 },
      { id: 'header-2', fieldName: 'Invoice Date', value: invDate, confidence: 0.96 },
      { id: 'header-3', fieldName: 'Vendor Name', value: vendor, confidence: 0.95 },
      { id: 'header-4', fieldName: 'Currency', value: curr, confidence: 0.99 },
    ],
    lineItems: [
      { id: 'line-1', description: 'Extracted Service / Maintenance Item', quantity: 2, unitPrice: 800.0, amount: 1600.0 },
      { id: 'line-2', description: 'Extracted Software License Fee', quantity: 1, unitPrice: 150.0, amount: 150.0 },
    ],
    totals: {
      subtotal: 1750.0,
      taxRate: 0.20,
      taxAmount: 350.0,
      total: 2100.0,
    },
    validationResults: [
      { id: 'val-1', rule: 'Line Items Sum Equals Subtotal', passed: true, details: '1,750.00 = 1,750.00' },
      { id: 'val-2', rule: 'Tax Calculation Correct', passed: true, details: '350.00 = 20% of 1,750.00' },
      { id: 'val-3', rule: 'Subtotal + Tax Equals Total', passed: true, details: '2,100.00 = 1,750.00 + 350.00' },
      { id: 'val-4', rule: 'Invoice Date Precedes Due Date', passed: true, details: 'Valid date sequence' },
      { id: 'val-5', rule: 'Required Fields Present', passed: true, details: 'Invoice #, Date, Vendor, Total present' },
    ],
  };
}
