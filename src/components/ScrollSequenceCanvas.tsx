'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { preloadedImageCache } from '@/lib/imagePreloader';

interface ScrollSequenceCanvasProps {
  frameCount: number;
  getFrameUrl: (frameIndexOneBased: number) => string;
  scrollContainerRef: RefObject<HTMLElement | null>;
  reducedMotionFrame?: number;
  fitMode?: 'smart' | 'cover';
  className?: string;
  onProgressUpdate?: (progress: number, frameOneBased: number) => void;
  ariaLabel?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function ScrollSequenceCanvas({
  frameCount,
  getFrameUrl,
  scrollContainerRef,
  reducedMotionFrame = 1,
  fitMode = 'smart',
  className = '',
  onProgressUpdate,
  ariaLabel,
}: ScrollSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onProgressRef = useRef(onProgressUpdate);

  useEffect(() => {
    onProgressRef.current = onProgressUpdate;
  }, [onProgressUpdate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = scrollContainerRef.current;
    if (!canvas || !container || frameCount <= 0) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let cancelled = false;
    const images: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);

    let targetProgress = 0;
    let shownProgress = 0;
    let lastDrawnFrame = -1;
    let lastWidth = 0;
    let lastHeight = 0;
    let rafId: number | null = null;
    let lastTickTime = 0;
    let isNearViewport = true;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const getScrollProgress = () => {
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      return clamp(-rect.top / scrollable, 0, 1);
    };

    const findBestLoadedImage = (targetIdx: number): HTMLImageElement | null => {
      const direct = images[targetIdx];
      if (direct && direct.complete && direct.naturalWidth > 0) {
        return direct;
      }
      for (let offset = 1; offset < frameCount; offset++) {
        const prev = targetIdx - offset;
        if (prev >= 0) {
          const imgPrev = images[prev];
          if (imgPrev && imgPrev.complete && imgPrev.naturalWidth > 0) {
            return imgPrev;
          }
        }
        const next = targetIdx + offset;
        if (next < frameCount) {
          const imgNext = images[next];
          if (imgNext && imgNext.complete && imgNext.naturalWidth > 0) {
            return imgNext;
          }
        }
      }
      return null;
    };

    const drawFrame = (frameIdxZeroBased: number, forceRedraw = false) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayW = canvas.clientWidth;
      const displayH = canvas.clientHeight;
      if (displayW === 0 || displayH === 0) return;

      const pixelW = Math.round(displayW * dpr);
      const pixelH = Math.round(displayH * dpr);

      if (pixelW !== lastWidth || pixelH !== lastHeight) {
        canvas.width = pixelW;
        canvas.height = pixelH;
        lastWidth = pixelW;
        lastHeight = pixelH;
        forceRedraw = true;
      }

      if (!forceRedraw && frameIdxZeroBased === lastDrawnFrame) {
        return;
      }

      const img = findBestLoadedImage(frameIdxZeroBased);
      if (!img) return;

      lastDrawnFrame = frameIdxZeroBased;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, displayW, displayH);

      const imgW = img.naturalWidth;
      const imgH = img.naturalHeight;
      const viewportAspect = displayW / displayH;
      const imageAspect = imgW / imgH;

      let scale: number;
      if (fitMode === 'cover' || viewportAspect >= imageAspect * 0.72) {
        // Cover cleanly on landscape & tablet widths
        scale = Math.max(displayW / imgW, displayH / imgH);
      } else {
        // On tall portrait mobile screens, scale to preserve the full horizontal subject without clipping the visor
        const widthFit = (displayW / imgW) * 1.18;
        const maxCover = Math.max(displayW / imgW, displayH / imgH);
        scale = Math.min(maxCover, Math.max(displayW / imgW, widthFit));
      }

      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const offsetX = (displayW - drawW) / 2;
      const offsetY = (displayH - drawH) / 2;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const syncStaticReducedFrame = () => {
      const safeIdx = clamp(reducedMotionFrame - 1, 0, frameCount - 1);
      const staticProgress = frameCount > 1 ? safeIdx / (frameCount - 1) : 0;
      targetProgress = staticProgress;
      shownProgress = staticProgress;
      drawFrame(safeIdx, true);
      onProgressRef.current?.(staticProgress, safeIdx + 1);
    };

    const tick = (now: number) => {
      if (cancelled || reducedMotion) {
        rafId = null;
        return;
      }

      const dt = Math.min(100, now - (lastTickTime || now));
      lastTickTime = now;

      const smoothing = 0.2;
      const factor = 1 - Math.pow(1 - smoothing, dt / 16.667);
      shownProgress += (targetProgress - shownProgress) * factor;

      if (Math.abs(targetProgress - shownProgress) < 0.00045) {
        shownProgress = targetProgress;
        rafId = null;
        lastTickTime = 0;
      } else {
        rafId = window.requestAnimationFrame(tick);
      }

      const frameIdx = clamp(
        Math.round(shownProgress * (frameCount - 1)),
        0,
        frameCount - 1
      );
      drawFrame(frameIdx);
      onProgressRef.current?.(shownProgress, frameIdx + 1);
    };

    const startLoopIfNeeded = () => {
      if (reducedMotion) return;
      if (rafId === null && isNearViewport) {
        lastTickTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (reducedMotion) return;
      targetProgress = getScrollProgress();
      startLoopIfNeeded();
    };

    const onResize = () => {
      if (reducedMotion) {
        syncStaticReducedFrame();
        return;
      }
      targetProgress = getScrollProgress();
      const frameIdx = clamp(
        Math.round(shownProgress * (frameCount - 1)),
        0,
        frameCount - 1
      );
      drawFrame(frameIdx, true);
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        syncStaticReducedFrame();
      } else {
        targetProgress = getScrollProgress();
        shownProgress = targetProgress;
        const frameIdx = clamp(
          Math.round(shownProgress * (frameCount - 1)),
          0,
          frameCount - 1
        );
        drawFrame(frameIdx, true);
        onProgressRef.current?.(shownProgress, frameIdx + 1);
        startLoopIfNeeded();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isNearViewport = entry.isIntersecting;
        if (isNearViewport && !reducedMotion) {
          targetProgress = getScrollProgress();
          startLoopIfNeeded();
        }
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(container);

    // Build progressive loading queue: Frame 1, reduced-motion frame, keyframes, then all remaining frames
    const loadQueue: number[] = [];
    const queued = new Set<number>();
    const enqueue = (idx: number) => {
      if (idx >= 0 && idx < frameCount && !queued.has(idx)) {
        queued.add(idx);
        loadQueue.push(idx);
      }
    };

    enqueue(0);
    enqueue(clamp(reducedMotionFrame - 1, 0, frameCount - 1));
    for (let step = 8; step < frameCount; step += 8) enqueue(step);
    for (let step = 4; step < frameCount; step += 8) enqueue(step);
    for (let i = 0; i < frameCount; i++) enqueue(i);

    let cursor = 0;
    const concurrency = 10;

    const loadNext = () => {
      if (cancelled || cursor >= loadQueue.length) return;
      const idx = loadQueue[cursor++];
      const url = getFrameUrl(idx + 1);
      const cached = preloadedImageCache.get(url);

      if (cached && cached.complete && cached.naturalWidth > 0) {
        images[idx] = cached;
        const activeIdx = reducedMotion
          ? clamp(reducedMotionFrame - 1, 0, frameCount - 1)
          : clamp(Math.round(shownProgress * (frameCount - 1)), 0, frameCount - 1);

        if (idx === 0 || idx === activeIdx || lastDrawnFrame === -1) {
          drawFrame(activeIdx, true);
        }
        loadNext();
        return;
      }

      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        preloadedImageCache.set(url, img);
        images[idx] = img;
        const activeIdx = reducedMotion
          ? clamp(reducedMotionFrame - 1, 0, frameCount - 1)
          : clamp(Math.round(shownProgress * (frameCount - 1)), 0, frameCount - 1);

        if (idx === 0 || idx === activeIdx || lastDrawnFrame === -1) {
          drawFrame(activeIdx, true);
        }
        loadNext();
      };
      img.onerror = () => {
        if (!cancelled) loadNext();
      };
      img.src = url;
    };

    // Initialize current state before starting image workers
    if (reducedMotion) {
      syncStaticReducedFrame();
    } else {
      targetProgress = getScrollProgress();
      shownProgress = targetProgress;
      onProgressRef.current?.(shownProgress, clamp(Math.round(shownProgress * (frameCount - 1)) + 1, 1, frameCount));
    }

    for (let i = 0; i < Math.min(concurrency, loadQueue.length); i++) {
      loadNext();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      cancelled = true;
      io.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [frameCount, getFrameUrl, scrollContainerRef, reducedMotionFrame, fitMode]);

  return (
    <canvas
      ref={canvasRef}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      className={className}
    />
  );
}
