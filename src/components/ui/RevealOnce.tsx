'use client';
import { useEffect } from 'react';

/** Elements that animate in as they come into view (see motion.css). */
const TARGETS = '.slide-l, .slide-r, .slide-fade, .hp-tile, .pg-panel, .pg-visual, .vt-panel, .px-rise, .hp-front, .hs-rule';

/** Plays each entrance every time an element comes up from the bottom of the screen (scrolling down), and never moves
 *  anything while scrolling up: an element reached from above simply appears in place (`data-still`). An element is reset
 *  only once it has left through the bottom edge, so it is ready to play again on the next scroll down.
 *  Without JavaScript, or with reduced motion, nothing is hidden. */
export default function RevealOnce() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        const el = e.target as HTMLElement, edge = e.rootBounds?.bottom ?? innerHeight;
        if (e.isIntersecting) {
          if (el.dataset.shown !== undefined) continue;
          if (e.boundingClientRect.top < 0) el.dataset.still = ''; else delete el.dataset.still;
          el.dataset.shown = '';
        } else if (e.boundingClientRect.top >= edge) {
          delete el.dataset.shown; delete el.dataset.still;
        }
      }
    }, { rootMargin: '0px' });  // start the moment an element enters, so it is never seen blank
    const watched = new WeakSet<Element>();
    const scan = () => document.querySelectorAll<HTMLElement>(TARGETS).forEach(el => { if (!watched.has(el)) { watched.add(el); io.observe(el); } });
    // Whatever is already on screen when the page loads stays as it is: hiding it now just to play an entrance would read as a flicker.
    document.querySelectorAll<HTMLElement>(TARGETS).forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { el.dataset.still = ''; el.dataset.shown = ''; } });
    scan();
    root.classList.add('js-reveal');
    let queued = 0;
    const mo = new MutationObserver(() => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; scan(); }); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); cancelAnimationFrame(queued); root.classList.remove('js-reveal'); };
  }, []);
  return null;
}
