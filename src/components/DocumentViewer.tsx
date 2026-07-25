import React, { useState, useEffect } from 'react';
import { BoundingBox as BoundingBoxType, SampleDocument } from '../types';
import { BoundingBox } from './BoundingBox';
import { Loader2, ZoomIn, Info } from 'lucide-react';

const FALLBACK_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1100" width="800" height="1100" style="background:%23f8fafc;"><rect width="800" height="1100" fill="%23f8fafc"/><text x="400" y="550" font-family="sans-serif" font-size="24" fill="%2364748b" text-anchor="middle">Sample Document Image</text></svg>`;

interface DocumentViewerProps {
  sample: SampleDocument;
  boundingBoxes: BoundingBoxType[];
  hoveredFieldId: string | null;
  isLoading: boolean;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({
  sample,
  boundingBoxes,
  hoveredFieldId,
  isLoading,
}) => {
  const [hasImageError, setHasImageError] = useState(false);

  // Reset image error state when sample changes
  useEffect(() => {
    setHasImageError(false);
  }, [sample.id]);

  const imageSrc = hasImageError ? FALLBACK_SVG : sample.imagePath;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header Bar */}
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-sm text-slate-800">{sample.title}</span>
          <span className="text-xs text-slate-500 font-mono">({sample.imageWidth}x{sample.imageHeight}px)</span>
        </div>
        <div className="flex items-center text-xs text-slate-500 gap-1 bg-white px-2.5 py-1 rounded border border-slate-200">
          <ZoomIn className="w-3.5 h-3.5 text-blue-600" />
          <span>Interactive SVG Bounding Overlay</span>
        </div>
      </div>

      {/* Main Image Container */}
      <div className="relative flex-1 p-3 flex items-center justify-center bg-slate-100/50 overflow-auto min-h-[450px]">
        <div className="relative max-w-full inline-block rounded border border-slate-300 bg-white shadow-md">
          {/* Base Document Image */}
          <img
            src={imageSrc}
            alt={sample.title}
            onError={() => setHasImageError(true)}
            className="w-full h-auto max-h-[750px] object-contain block rounded"
          />

          {/* SVG Bounding Box Layer */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {boundingBoxes.map((box) => (
              <BoundingBox
                key={box.fieldId}
                box={box}
                isActive={hoveredFieldId === box.fieldId}
              />
            ))}
          </svg>

          {/* Simulated Processing Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] rounded flex flex-col items-center justify-center text-white transition-opacity duration-200 z-20">
              <Loader2 className="w-10 h-10 text-blue-400 animate-spin mb-3" />
              <p className="font-semibold text-base tracking-wide">Analysing document...</p>
              <p className="text-xs text-slate-300 mt-1">Extracting metadata &amp; visual bounding coordinates</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Helper Tip */}
      <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-blue-600" />
          <span>Hover or tap fields in extraction panel to highlight source region</span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">SVG Box Engine v1.0</span>
      </div>
    </div>
  );
};
