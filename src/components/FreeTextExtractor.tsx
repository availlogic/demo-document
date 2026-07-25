import React, { useState } from 'react';
import { extractFreeText, RateLimitError } from '../utils/api';
import { ExtractionResult } from '../types';
import { ExtractionPanel } from './ExtractionPanel';
import { RateLimitBanner } from './RateLimitBanner';
import { Bot, Play, Loader2, Sparkles, AlertCircle } from 'lucide-react';

const DEFAULT_SAMPLE_TEXT = `INVOICE
Vendor: Apex Systems Ltd
123 Innovation Way, London, EC1A 1BB
Invoice #: INV-2026-0847
Invoice Date: 15 July 2026
Due Date: 15 August 2026

Line Items:
1. Server Maintenance - 2 x GBP 800.00 = GBP 1,600.00
2. SSL Certificate Renewal - 1 x GBP 150.00 = GBP 150.00

Subtotal: GBP 1,750.00
VAT (20%): GBP 350.00
Total Amount Due: GBP 2,100.00`;

export const FreeTextExtractor: React.FC = () => {
  const [inputText, setInputText] = useState(DEFAULT_SAMPLE_TEXT);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [rateLimitMsg, setRateLimitMsg] = useState<string | null>(null);
  const [hoveredFieldId, setHoveredFieldId] = useState<string | null>(null);

  const handleExtract = async () => {
    if (!inputText.trim() || inputText.trim().length < 10) {
      setErrorMsg('Please enter at least 10 characters of invoice text.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setRateLimitMsg(null);

    try {
      const data = await extractFreeText(inputText);
      setResult(data);
    } catch (err: unknown) {
      if (err instanceof RateLimitError) {
        setRateLimitMsg(err.message);
      } else if (err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('An unexpected error occurred during live extraction.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="my-10 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-blue-100 text-blue-700">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              Free-Text AI Extraction Sandbox
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                Claude 3.5 Sonnet Edge Proxy
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Paste raw invoice text below to test live zero-shot LLM extraction via Cloudflare Pages Function.
            </p>
          </div>
        </div>
      </div>

      {rateLimitMsg && (
        <RateLimitBanner message={rateLimitMsg} onDismiss={() => setRateLimitMsg(null)} />
      )}

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 my-3 flex items-center gap-2 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
        {/* Left Text Input Column */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Raw Invoice / Document Text Input
          </label>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={12}
            className="w-full p-3.5 font-mono text-xs text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:bg-white outline-none resize-none"
            placeholder="Paste raw invoice text here..."
          />

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => setInputText(DEFAULT_SAMPLE_TEXT)}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium"
            >
              Reset to Sample Text
            </button>

            <button
              onClick={handleExtract}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50 transition-all shadow-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Extracting AI Data...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Extract Data</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Output Results Column */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Live Extraction Results Output
          </label>

          {result ? (
            <ExtractionPanel
              result={result}
              hoveredFieldId={hoveredFieldId}
              onHoverField={setHoveredFieldId}
            />
          ) : (
            <div className="h-[360px] border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <Bot className="w-12 h-12 text-slate-300 mb-2" />
              <p className="text-sm font-medium text-slate-600">No Live Data Extracted Yet</p>
              <p className="text-xs text-slate-400 mt-1 max-w-xs">
                Click <strong className="text-slate-600">"Extract Data"</strong> above to execute the serverless LLM extraction proxy.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
