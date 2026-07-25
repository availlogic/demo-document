import React, { useState, useEffect, useRef } from 'react';
import { extractInvoiceData, RateLimitError } from '../utils/api';
import { ExtractionResult } from '../types';
import { ExtractionPanel } from './ExtractionPanel';
import { RateLimitBanner } from './RateLimitBanner';
import { Bot, Play, Loader2, Sparkles, AlertCircle, Upload, Image as ImageIcon, Trash2, FileText } from 'lucide-react';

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

const CACHE_KEY = 'cached_invoice_image';

interface CachedImage {
  dataUrl: string;
  mediaType: string;
  fileName: string;
}

export const FreeTextExtractor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'image' | 'freetext'>('image');
  const [inputText, setInputText] = useState(DEFAULT_SAMPLE_TEXT);
  const [cachedImage, setCachedImage] = useState<CachedImage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [rateLimitMsg, setRateLimitMsg] = useState<string | null>(null);
  const [hoveredFieldId, setHoveredFieldId] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load single cached invoice image from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CACHE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.dataUrl) {
          setCachedImage(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveImageToCache = (dataUrl: string, mediaType: string, fileName: string) => {
    const item: CachedImage = { dataUrl, mediaType, fileName };
    setCachedImage(item);
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(item));
    } catch {
      // Storage quota exceeded fallback
    }
  };

  const removeCachedImage = () => {
    setCachedImage(null);
    try {
      localStorage.removeItem(CACHE_KEY);
    } catch {
      // Ignore
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPEG, WEBP).');
      return;
    }

    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const resultUrl = e.target?.result as string;
      if (!resultUrl) return;

      // Optional client compression using Canvas to ensure fit in localStorage
      const img = new Image();
      img.onload = () => {
        const maxDim = 1600;
        let width = img.width;
        let height = img.height;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          const compressedUrl = canvas.toDataURL(file.type || 'image/jpeg', 0.85);
          saveImageToCache(compressedUrl, file.type || 'image/jpeg', file.name);
        } else {
          saveImageToCache(resultUrl, file.type || 'image/jpeg', file.name);
        }
      };
      img.onerror = () => {
        saveImageToCache(resultUrl, file.type || 'image/jpeg', file.name);
      };
      img.src = resultUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleExtractImage = async () => {
    if (!cachedImage) {
      setErrorMsg('Please upload an invoice image first.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setRateLimitMsg(null);

    try {
      const data = await extractInvoiceData({
        image: cachedImage.dataUrl,
        mediaType: cachedImage.mediaType,
      });
      setResult(data);
    } catch (err: unknown) {
      if (err instanceof RateLimitError) {
        setRateLimitMsg(err.message);
      } else if (err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('An unexpected error occurred during live image extraction.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleExtractText = async () => {
    if (!inputText.trim() || inputText.trim().length < 10) {
      setErrorMsg('Please enter at least 10 characters of invoice text.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setRateLimitMsg(null);

    try {
      const data = await extractInvoiceData({ text: inputText });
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 pb-3 border-b border-slate-200 gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-blue-100 text-blue-700">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              AI Invoice Extraction Sandbox
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                MiniMax M3 Vision & Claude 3.5
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Upload an invoice image or paste raw text to test live zero-shot LLM vision extraction & export.
            </p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('image')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'image'
                ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Invoice Image Upload</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('freetext')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'freetext'
                ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Free-Text Sandbox</span>
          </button>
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
        {/* Left Input Column - Image or FreeText */}
        {activeTab === 'image' ? (
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Upload Invoice Image (Cached Locally)
            </label>

            <input
              type="file"
              ref={fileInputRef}
              accept="image/png,image/jpeg,image/jpg,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />

            {cachedImage ? (
              <div className="border border-slate-200 bg-slate-50 rounded-xl p-4 flex flex-col items-center space-y-3">
                <div className="relative max-h-64 overflow-hidden rounded-lg border border-slate-300 shadow-xs bg-white w-full flex items-center justify-center">
                  <img
                    src={cachedImage.dataUrl}
                    alt="Cached Invoice Preview"
                    className="max-h-64 object-contain"
                  />
                </div>

                <div className="flex items-center justify-between w-full text-xs text-slate-600 pt-1">
                  <span className="font-mono truncate max-w-[200px]" title={cachedImage.fileName}>
                    📄 {cachedImage.fileName}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-blue-600 hover:text-blue-800 font-semibold"
                    >
                      Replace Image
                    </button>
                    <button
                      type="button"
                      onClick={removeCachedImage}
                      className="text-red-600 hover:text-red-800 font-semibold inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`h-[280px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-center p-6 cursor-pointer transition-all ${
                  isDragOver
                    ? 'border-blue-500 bg-blue-50/50 scale-[0.99]'
                    : 'border-slate-300 bg-slate-50 hover:bg-slate-100/70 hover:border-slate-400'
                }`}
              >
                <div className="p-3 rounded-full bg-blue-100 text-blue-600 mb-3">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-slate-800">
                  Click to select or drag & drop invoice image
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Supports PNG, JPG, WEBP (Single image cached in browser LocalStorage)
                </p>
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-400">
                {cachedImage ? '1 image cached in LocalStorage' : 'No image loaded'}
              </span>

              <button
                type="button"
                onClick={handleExtractImage}
                disabled={isLoading || !cachedImage}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50 transition-all shadow-sm"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Extracting Vision Data...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    <span>Extract Image Data</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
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
                type="button"
                onClick={handleExtractText}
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
        )}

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
                Upload an image or paste text and click <strong className="text-slate-600">"Extract Data"</strong> to execute live LLM extraction.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
