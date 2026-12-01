'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { clamp } from './site';

/** Incrementing counter every `ms` — drives the template's animated demos. */
export function useTick(ms = 1300): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return tick;
}

/** Current viewport width, updated on resize (SSR-safe default). */
export function useViewportWidth(initial = 1300): number {
  const [w, setW] = useState(initial);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

/**
 * Scroll progress [0,1] of a tall pinned section, matching ubora-kit's scrub:
 * p = clamp(-rect.top / (rect.height - viewportHeight)).
 */
export function useScrollProgress<T extends HTMLElement>(ref: RefObject<T | null>): number {
  const [p, setP] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    const run = () => {
      raf.current = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(clamp(-r.top / Math.max(1, r.height - window.innerHeight)));
    };
    const on = () => {
      if (!raf.current) raf.current = requestAnimationFrame(run);
    };
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    setTimeout(run, 60);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [ref]);
  return p;
}

/** Fallback reveal: adds `.in` to `[data-rv]` elements in view (CSS handles the rest). */
export function useReveal(): void {
  useEffect(() => {
    if (CSS.supports?.('animation-timeline: view()')) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]'));
    const run = () => {
      const vh = window.innerHeight;
      for (const el of els) {
        if (el.classList.contains('in')) continue;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add('in');
      }
    };
    run();
    window.addEventListener('scroll', run, { passive: true });
    window.addEventListener('resize', run);
    return () => {
      window.removeEventListener('scroll', run);
      window.removeEventListener('resize', run);
    };
  }, []);
}
