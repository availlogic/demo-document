import { describe, it, expect } from 'vitest';
import { SAMPLE_DOCUMENTS } from '../../src/data/sampleDocuments';
import { SAMPLE_EXTRACTIONS } from '../../src/data/sampleExtractions';
import { SAMPLE_BOUNDING_BOXES } from '../../src/data/sampleBoundingBoxes';

describe('Sample Data Integrity', () => {
  it('should contain 4 defined sample documents (Samples A, B, C, D)', () => {
    expect(SAMPLE_DOCUMENTS).toHaveLength(4);
    const ids = SAMPLE_DOCUMENTS.map((d) => d.id);
    expect(ids).toEqual(['sample-a', 'sample-b', 'sample-c', 'sample-d']);
  });

  it('should have matching extractions for each sample document', () => {
    SAMPLE_DOCUMENTS.forEach((doc) => {
      const extraction = SAMPLE_EXTRACTIONS[doc.id];
      expect(extraction).toBeDefined();
      expect(extraction.documentId).toBe(doc.id);
      expect(extraction.headerFields.length).toBeGreaterThan(0);
      expect(extraction.lineItems.length).toBeGreaterThan(0);
      expect(extraction.totals).toBeDefined();
      expect(extraction.validationResults).toHaveLength(5);
    });
  });

  it('should have bounding boxes mapped for every sample document', () => {
    SAMPLE_DOCUMENTS.forEach((doc) => {
      const boundingBoxes = SAMPLE_BOUNDING_BOXES[doc.id];
      expect(boundingBoxes).toBeDefined();
      expect(boundingBoxes.length).toBeGreaterThan(0);

      boundingBoxes.forEach((bb) => {
        expect(bb.x).toBeGreaterThanOrEqual(0);
        expect(bb.x).toBeLessThanOrEqual(100);
        expect(bb.y).toBeGreaterThanOrEqual(0);
        expect(bb.y).toBeLessThanOrEqual(100);
        expect(bb.width).toBeGreaterThan(0);
        expect(bb.height).toBeGreaterThan(0);
      });
    });
  });

  it('should flag Sample D as having validation errors', () => {
    const sampleD = SAMPLE_DOCUMENTS.find((d) => d.id === 'sample-d');
    expect(sampleD?.hasValidationErrors).toBe(true);

    const extractionD = SAMPLE_EXTRACTIONS['sample-d'];
    const failedCheck = extractionD.validationResults.find((v) => !v.passed);
    expect(failedCheck).toBeDefined();
    expect(failedCheck?.details).toContain('Expected 2,750.00, found 2,000.00');
  });

  it('should have valid XML syntax in all SVG sample document files', () => {
    const fs = require('fs');
    const path = require('path');
    const parser = new DOMParser();

    SAMPLE_DOCUMENTS.forEach((doc) => {
      const relPath = doc.imagePath.startsWith('/src/')
        ? '../../' + doc.imagePath.replace(/^\//, '')
        : '../../public' + (doc.imagePath.startsWith('/') ? doc.imagePath : '/' + doc.imagePath);
      const filePath = path.resolve(__dirname, relPath);
      const svgContent = fs.readFileSync(filePath, 'utf-8');
      const xmlDoc = parser.parseFromString(svgContent, 'image/svg+xml');
      const parserError = xmlDoc.querySelector('parsererror');

      expect(parserError, `SVG file at ${doc.imagePath} contains XML parsing errors: ${parserError?.textContent}`).toBeNull();
    });
  });
});
