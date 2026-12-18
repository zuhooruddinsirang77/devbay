'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { services } from '@/data/site';
import 'swiper/css';
import './core-services.css';

const DELAY = 3500;
const pad = (n: number) => String(n).padStart(2, '0');

/** The centred scene leans towards the pointer and catches a soft light (mouse only; touch and reduced motion stay flat). */
function tilt(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget, r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--rx', `${((.5 - y) * 7).toFixed(2)}deg`); el.style.setProperty('--ry', `${((x - .5) * 9).toFixed(2)}deg`);
  el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`); el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
}
function untilt(e: React.PointerEvent<HTMLElement>) { ['--rx', '--ry', '--gx', '--gy'].forEach(p => e.currentTarget.style.removeProperty(p)); }

/** Full-width rail of service scenes. The centred service comes forward, lit; the others wait behind.
 *  Drag, swipe, use the arrow keys or buttons, click a side card or pick a name below. Advances by itself while on screen;
 *  the pause button (or a reduced-motion setting) stops it. */
export default function CoreServices() {
  const swiper = useRef<SwiperType | null>(null), section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0), [paused, setPaused] = useState(false), [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce && swiper.current) swiper.current.params.speed = 0;
    const io = new IntersectionObserver(([e]) => { setOnScreen(e.isIntersecting); if (reduce) setPaused(true); }, { threshold: .25 });
    if (section.current) io.observe(section.current);
    return () => io.disconnect();
  }, []);
  const running = onScreen && !paused;
  useEffect(() => { const s = swiper.current; if (!s || s.destroyed) return; if (running) s.autoplay.start(); else s.autoplay.stop(); }, [running]);
  /** Manual moves never switch the rail off: autoplay simply restarts its timer from the new slide. Only the pause button stops it. */
  const take = (move: (s: SwiperType) => void) => { if (swiper.current) move(swiper.current); };
  return <section id="services" ref={section} className="cs" aria-labelledby="core-title" aria-roledescription="carousel">
    <div className="cs-head">
      <h2 id="core-title"><span className="slide-r">Core</span> <strong className="slide-l">Services</strong></h2>
      <p className="slide-fade">We bridge the gap between <b>vision and execution</b>, with high-impact technical solutions designed to <b>scale your business</b> and streamline your operations.</p>
    </div>
    <div>
      <Swiper className="cs-rail" modules={[A11y, Autoplay, Keyboard]} slidesPerView="auto" centeredSlides loop grabCursor speed={850} spaceBetween={24} keyboard={{ enabled: true, onlyInViewport: true }}
        autoplay={{ delay: DELAY, disableOnInteraction: false }} a11y={{ enabled: false }}
        onSwiper={s => { swiper.current = s; s.autoplay.stop(); }} onRealIndexChange={s => setActive(s.realIndex)}>
        {services.map((s, i) => {
          const on = i === active;
          return <SwiperSlide key={s.slug} className="cs-slide" data-active={on} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${services.length}: ${s.title}`}>
            <Link href={`/services/${s.slug}`} className="cs-card" draggable={false}
              onClick={e => { if (!on) { e.preventDefault(); take(w => w.slideToLoop(i)); } }}
              onFocus={e => { if (!on && e.currentTarget.matches(':focus-visible')) take(w => w.slideToLoop(i)); }}>
              <span className="cs-shot" onPointerMove={on ? tilt : undefined} onPointerLeave={untilt}>
                <span className="cs-tilt"><Image src={`/images/services/${s.slug}.webp`} alt="" fill sizes="(max-width: 1023px) 82vw, 32vw" draggable={false} /><span className="cs-glare" aria-hidden="true" /></span>
                <span className="cs-num" aria-hidden="true">{pad(i + 1)}</span>
              </span>
              <span className="cs-body">
                <span className="cs-text"><h3>{s.title}</h3><p>{s.short}</p></span>
                <span className="cs-more" aria-hidden="true"><ArrowUpRight /></span>
              </span>
            </Link>
          </SwiperSlide>;
        })}
      </Swiper>
    </div>
    <div className="cs-nav">
      <p className="cs-count" aria-live={running ? 'off' : 'polite'}><b>{pad(active + 1)}</b><span> / {pad(services.length)}</span><span className="sr-only">: {services[active].title}</span></p>
      <ul className="cs-index" data-running={running} style={{ '--cs-time': `${DELAY}ms` } as React.CSSProperties}>
        {services.map((s, i) => <li key={s.slug}><button type="button" aria-label={`Show ${s.title}`} aria-current={i === active ? 'true' : undefined} onClick={() => take(w => w.slideToLoop(i))}><span>{s.title}</span></button></li>)}
      </ul>
      <div className="cs-ctrl">
        <button type="button" aria-label="Previous service" onClick={() => take(w => w.slidePrev())}><ArrowLeft aria-hidden="true" /></button>
        <button type="button" aria-label={paused ? 'Play services' : 'Pause services'} onClick={() => setPaused(p => !p)}>{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button>
        <button type="button" aria-label="Next service" onClick={() => take(w => w.slideNext())}><ArrowRight aria-hidden="true" /></button>
      </div>
    </div>
  </section>;
}
