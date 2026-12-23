'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export default function SmoothScroll() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return;
    let cleanup: (() => void) | undefined;
    let disposed = false;
    Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')]).then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ anchors: true, duration: 1.05, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      // Instant jumps (film chapters) go through Lenis, which would otherwise carry on with its own momentum.
      const jump = (event: Event) => { event.preventDefault(); lenis.scrollTo((event as CustomEvent<number>).detail, { immediate: true, force: true }); };
      window.addEventListener('devbay:jump', jump);
      cleanup = () => { window.removeEventListener('devbay:jump', jump); gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => { disposed = true; cleanup?.(); };
  }, [path]);
  return null;
}
