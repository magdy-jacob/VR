'use client';

import { useEffect, useRef } from 'react';

/**
 * Global, opt-in micro-interactions for fine-pointer devices:
 * - [data-magnetic]: element drifts slightly toward the cursor.
 * - [data-cursor="Label"]: a soft cursor ring grows and shows the label while hovering.
 * Nothing runs on touch devices or with prefers-reduced-motion.
 */
export function MotionEffects() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;

    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      raf = 0,
      shown = false;
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      ring.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        if (!shown) {
          shown = true;
          cx = x;
          cy = y;
          raf = requestAnimationFrame(loop);
        }
        label.textContent = cursorEl.dataset.cursor ?? '';
        ring.classList.add('cursor-ring-on');
      } else if (shown) {
        shown = false;
        cancelAnimationFrame(raf);
        ring.classList.remove('cursor-ring-on');
      }

      const mag = target?.closest<HTMLElement>('[data-magnetic]');
      document.querySelectorAll<HTMLElement>('[data-magnetic].is-magnet').forEach((el) => {
        if (el !== mag) {
          el.style.transform = '';
          el.classList.remove('is-magnet');
        }
      });
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        mag.classList.add('is-magnet');
        mag.style.transform = `translate3d(${(dx * 8).toFixed(1)}px, ${(dy * 6).toFixed(1)}px, 0)`;
      }
    };
    const onLeave = () => {
      shown = false;
      cancelAnimationFrame(raf);
      ring.classList.remove('cursor-ring-on');
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="cursor-ring pointer-events-none fixed left-0 top-0 z-[90] hidden h-20 w-20 items-center justify-center rounded-full border border-[#ffb36b]/70 bg-[#ff7a26]/15 backdrop-blur-[2px] md:flex"
    >
      <span ref={labelRef} className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#fff1e0]" />
    </div>
  );
}
