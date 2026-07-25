import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DocumentViewer } from '../../src/components/DocumentViewer';
import { SAMPLE_DOCUMENTS } from '../../src/data/sampleDocuments';
import { SAMPLE_BOUNDING_BOXES } from '../../src/data/sampleBoundingBoxes';

describe('DocumentViewer Integration', () => {
  const sampleA = SAMPLE_DOCUMENTS[0];
  const boundingBoxes = SAMPLE_BOUNDING_BOXES[sampleA.id] || [];

  it('renders document title and base image with valid imagePath', () => {
    render(
      <DocumentViewer
        sample={sampleA}
        boundingBoxes={boundingBoxes}
        hoveredFieldId={null}
        isLoading={false}
      />
    );

    expect(screen.getByText(sampleA.title)).toBeInTheDocument();
    const img = screen.getByAltText(sampleA.title) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toBeTruthy();
  });

  it('handles image loading error gracefully by triggering fallback image path on onError', () => {
    const brokenSample = {
      ...sampleA,
      imagePath: '/non-existent-invalid-image.svg',
    };

    render(
      <DocumentViewer
        sample={brokenSample}
        boundingBoxes={boundingBoxes}
        hoveredFieldId={null}
        isLoading={false}
      />
    );

    const img = screen.getByAltText(brokenSample.title) as HTMLImageElement;
    expect(img).toBeInTheDocument();

    // Trigger onError event on img tag
    fireEvent.error(img);

    // After onError, img src should fallback to a valid fallback or inline SVG data URL
    expect(img.src).toContain('data:image/svg+xml');
  });
});
