import { useState, useEffect } from 'react';
import { useIframeAutoHeight } from './hooks/useIframeAutoHeight';
import { SAMPLE_DOCUMENTS } from './data/sampleDocuments';
import { SAMPLE_EXTRACTIONS } from './data/sampleExtractions';
import { SAMPLE_BOUNDING_BOXES } from './data/sampleBoundingBoxes';
import { SampleDocument, ExtractionResult } from './types';

import { Topbar } from './components/Topbar';
import { IntroBanner } from './components/IntroBanner';
import { SampleSelector } from './components/SampleSelector';
import { DocumentViewer } from './components/DocumentViewer';
import { ExtractionPanel } from './components/ExtractionPanel';
import { FreeTextExtractor } from './components/FreeTextExtractor';

export function App() {
  // 启用 iframe 高度自适应通信
  useIframeAutoHeight();

  const [selectedSample, setSelectedSample] = useState<SampleDocument>(SAMPLE_DOCUMENTS[0]);
  const [currentExtraction, setCurrentExtraction] = useState<ExtractionResult>(
    SAMPLE_EXTRACTIONS[SAMPLE_DOCUMENTS[0].id]
  );
  const [hoveredFieldId, setHoveredFieldId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSelectSample = (sample: SampleDocument) => {
    if (sample.id === selectedSample.id && !isLoading) return;

    setSelectedSample(sample);
    setIsLoading(true);
    setHoveredFieldId(null);

    // Simulated 1.2s analysis overlay for visual UX realism
    setTimeout(() => {
      setCurrentExtraction(SAMPLE_EXTRACTIONS[sample.id]);
      setIsLoading(false);
    }, 1200);
  };

  useEffect(() => {
    // Scroll to top on initial load
    window.scrollTo(0, 0);
  }, []);

  const currentBoundingBoxes = SAMPLE_BOUNDING_BOXES[selectedSample.id] || [];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* Topbar Header */}
      <Topbar />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Hero Intro Banner */}
        <IntroBanner />

        {/* Sample Selector Toolbar */}
        <SampleSelector
          selectedSampleId={selectedSample.id}
          onSelectSample={handleSelectSample}
        />

        {/* Split Viewport Layout (50/50 Desktop, Stacked Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start my-4">
          {/* Left Column: Sticky Document Viewer with SVG Overlay */}
          <div className="lg:sticky lg:top-20">
            <DocumentViewer
              sample={selectedSample}
              boundingBoxes={currentBoundingBoxes}
              hoveredFieldId={hoveredFieldId}
              isLoading={isLoading}
            />
          </div>

          {/* Right Column: Scrollable Extraction Data Panel */}
          <div>
            <ExtractionPanel
              result={currentExtraction}
              hoveredFieldId={hoveredFieldId}
              onHoverField={setHoveredFieldId}
            />
          </div>
        </div>

        {/* Free-Text AI Extraction Sandbox Section */}
        <FreeTextExtractor />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 AvailLogic Inc. All rights reserved. Document AI Extraction Showcase.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
