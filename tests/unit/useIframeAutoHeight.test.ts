import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useIframeAutoHeight } from '../../src/hooks/useIframeAutoHeight';

describe('useIframeAutoHeight', () => {
  const originalParent = window.parent;
  let postMessageSpy: ReturnType<typeof vi.fn>;
  let mockResizeObserver: {
    observe: ReturnType<typeof vi.fn>;
    disconnect: ReturnType<typeof vi.fn>;
    unobserve: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    postMessageSpy = vi.fn();

    // Mock window.parent to simulate being embedded in iframe
    Object.defineProperty(window, 'parent', {
      configurable: true,
      value: {
        postMessage: postMessageSpy,
      },
    });

    // Mock ResizeObserver
    mockResizeObserver = {
      observe: vi.fn(),
      disconnect: vi.fn(),
      unobserve: vi.fn(),
    };

    vi.stubGlobal(
      'ResizeObserver',
      vi.fn().mockImplementation(() => mockResizeObserver)
    );
  });

  afterEach(() => {
    Object.defineProperty(window, 'parent', {
      configurable: true,
      value: originalParent,
    });
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should post height message on mount if inside iframe', () => {
    renderHook(() => useIframeAutoHeight());

    expect(postMessageSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'AVAILLOGIC_DEMO_RESIZE',
        height: expect.any(Number),
      }),
      '*'
    );
  });

  it('should attach ResizeObserver to document.body', () => {
    renderHook(() => useIframeAutoHeight());

    expect(ResizeObserver).toHaveBeenCalled();
    expect(mockResizeObserver.observe).toHaveBeenCalledWith(document.body);
  });

  it('should trigger postMessage on resize event', () => {
    renderHook(() => useIframeAutoHeight());
    postMessageSpy.mockClear();

    window.dispatchEvent(new Event('resize'));

    expect(postMessageSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'AVAILLOGIC_DEMO_RESIZE',
        height: expect.any(Number),
      }),
      '*'
    );
  });

  it('should clean up listeners and observer on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');

    const { unmount } = renderHook(() => useIframeAutoHeight());

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('load', expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
    expect(mockResizeObserver.disconnect).toHaveBeenCalled();
  });
});
