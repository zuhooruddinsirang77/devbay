'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, EffectFade, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, CirclePlay, Menu, Pause, Play } from 'lucide-react';
import { heroNav, slides, socialLinks, type HeroIcon } from '@/data/site';
import { SocialIcon } from '@/components/ui/SocialIcons';
import ThemeToggle from '@/components/ui/ThemeToggle';
import 'swiper/css';
import 'swiper/css/effect-fade';
import './hero.css';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
/** Feature glyphs drawn on one 48px grid so every icon shares stroke weight and optical size. */
function FeatureIcon({ name }: { name: HeroIcon }) {
  const shapes: Record<HeroIcon, React.ReactNode> = {
    box: <><path d="M24 5 40 14v20L24 43 8 34V14z" /><path d="m8 14 16 9 16-9M24 23v20" /></>,
    layers: <><path d="m24 6 20 10-20 10L4 16z" /><path d="m4 24 20 10 20-10" /><path d="m4 32 20 10 20-10" /></>,
    chart: <><rect x="5" y="31" width="7" height="12" /><rect x="15" y="23" width="7" height="20" /><rect x="25" y="15" width="7" height="28" /><rect x="35" y="6" width="7" height="37" /></>,
    bars: <><path d="M10 40V28M20 40V22M30 40V15M40 40V6" strokeWidth="4.4" /></>,
    gauge: <><path d="M6 36a19 19 0 1 1 36 0" /><path d="m24 34 8-14" /><circle cx="24" cy="35" r="2.2" /><path d="M10 25h3M35 25h3M24 11v3" /></>,
    cpu: <><rect x="12" y="12" width="24" height="24" rx="3" /><rect x="19" y="19" width="10" height="10" rx="1.5" /><path d="M18 6v6M24 6v6M30 6v6M18 36v6M24 36v6M30 36v6M6 18h6M6 24h6M6 30h6M36 18h6M36 24h6M36 30h6" /></>,
    code: <><path d="m14 15-9 9 9 9M34 15l9 9-9 9M28 8 20 40" /></>,
    cloud: <><path d="M14 36a9 9 0 0 1-1.5-17.9A12 12 0 0 1 35.6 15 10 10 0 0 1 36 36" /><path d="M24 44V26m-7 7 7-7 7 7" /></>,
  };
  return <svg viewBox="0 0 48 48" aria-hidden="true" {...stroke}>{shapes[name]}</svg>;
}

function HeroNav() {
  return <nav className="dbh-nav" aria-label="Main navigation">
    {heroNav.map(item => <Link key={item.href} href={item.href} className="dbh-nav-link" aria-current={item.href === '/' ? 'page' : undefined}>{item.label}</Link>)}
  </nav>;
}

/** The glyph drifts a few px toward the mouse (CSS applies it only when motion is allowed). Touch and pen are ignored. */
function magnet(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const el = event.currentTarget, box = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${((event.clientX - box.left) / box.width - .5) * 9}px`);
  el.style.setProperty('--my', `${((event.clientY - box.top) / box.height - .5) * 9}px`);
}
function unmagnet(event: React.PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--mx');
  event.currentTarget.style.removeProperty('--my');
}

/** Vertical rail on the hero's right edge (desktop). Only profiles with an approved URL are published. */
function SocialRail() {
  const live = socialLinks;
  return <nav className="dbh-social" aria-label="DevBay on social media">
    <span className="dbh-social-label" aria-hidden="true">Follow us</span>
    <ul>
      {live.map((s, i) => <li key={s.id} style={{ '--i': i } as React.CSSProperties}>
        {s.href
          ? <a className="dbh-social-link" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`DevBay on ${s.label} (opens in a new tab)`} onPointerMove={magnet} onPointerLeave={unmagnet}><SocialIcon id={s.id} /></a>
          : <a className="dbh-social-link" role="img" aria-label={`${s.label} (coming soon)`} onPointerMove={magnet} onPointerLeave={unmagnet}><SocialIcon id={s.id} /></a>}
        <span className="dbh-social-tip" aria-hidden="true">{s.label}</span>
      </li>)}
    </ul>
  </nav>;
}

export default function HeroSlider() {
  const swiper = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visited, setVisited] = useState([0]);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { if (media.matches) { if (swiper.current) swiper.current.params.speed = 0; swiper.current?.autoplay.stop(); setPaused(true); } };
    const visibility = () => { if (document.hidden || paused || media.matches) swiper.current?.autoplay.stop(); else swiper.current?.autoplay.start(); };
    update();
    document.addEventListener('visibilitychange', visibility);
    media.addEventListener('change', update);
    return () => { document.removeEventListener('visibilitychange', visibility); media.removeEventListener('change', update); };
  }, [paused]);
  const stop = () => { setPaused(true); swiper.current?.autoplay.stop(); };
  const total = String(slides.length).padStart(2, '0');
  const controls = (where: string) => <div className={`dbh-controls ${where}`}>
    <span className="dbh-count" aria-live="off"><b>0{active + 1}</b> / {total}</span>
    <button type="button" className="dbh-pause" aria-label={paused ? 'Play slides' : 'Pause slides'} onClick={() => { setPaused(!paused); if (paused) swiper.current?.autoplay.start(); else swiper.current?.autoplay.stop(); }}>{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button>
    <button type="button" className="dbh-round dbh-prev" aria-label="Previous slide" onClick={() => { stop(); swiper.current?.slidePrev(); }}><ChevronLeft aria-hidden="true" /></button>
    <span className="dbh-dots">{slides.map((slide, i) => <button key={slide.image} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={active === i ? 'true' : undefined} onClick={() => { stop(); swiper.current?.slideToLoop(i); }}><i /></button>)}</span>
    <button type="button" className="dbh-round dbh-next" aria-label="Next slide" onClick={() => { stop(); swiper.current?.slideNext(); }}><ChevronRight aria-hidden="true" /></button>
  </div>;
  return <section id="home" className="dbh" aria-label="DevBay introduction" aria-roledescription="carousel">
    <div className="dbh-top">
      <Link href="/" className="dbh-logo" aria-label="DevBay Technologies home"><Image src="/brand/devbay-logo.png" alt="DevBay" width={1129} height={298} loading="eager" fetchPriority="high" /></Link>
      <HeroNav />
      <ThemeToggle className="dbh-theme" />
      <Link href="/contact" className="dbh-cta">Get in Touch <ArrowUpRight aria-hidden="true" /></Link>
      <button type="button" className="dbh-burger" aria-label="Open navigation" onClick={() => window.dispatchEvent(new Event('devbay:open-menu'))}><Menu aria-hidden="true" /></button>
    </div>
    <Swiper modules={[A11y, Autoplay, EffectFade, Keyboard]} effect="fade" fadeEffect={{ crossFade: true }} speed={1100} loop keyboard={{ enabled: true, onlyInViewport: true }} autoplay={{ delay: 7000, disableOnInteraction: true, pauseOnMouseEnter: true }} onSwiper={s => { swiper.current = s; if (matchMedia('(prefers-reduced-motion: reduce)').matches) { s.params.speed = 0; s.autoplay.stop(); } }} onSlideChange={s => { setActive(s.realIndex); setVisited(prev => prev.includes(s.realIndex) ? prev : [...prev, s.realIndex]); }} onTouchStart={stop} onFocusCapture={stop} className="dbh-swiper">
      {slides.map((slide, index) => {
        const Heading = index === 0 ? 'h1' : 'h2';
        return <SwiperSlide key={slide.image} className={`dbh-slide-${index + 1}${slide.lightImage ? ' dbh-has-light' : ''}`} inert={active !== index} aria-hidden={active !== index}>
          <div className="dbh-art">{visited.includes(index) && <>
            <Image src={slide.image} alt="" fill priority={index === 0} sizes="100vw" quality={88} className={`dbh-image dbh-image-${index + 1}`} data-swap={slide.lightImage ? '' : undefined} />
            {slide.lightImage && <Image src={slide.lightImage} alt="" fill sizes="100vw" quality={88} className={`dbh-image dbh-image-${index + 1} dbh-img-light`} />}
          </>}</div>
          <div className="dbh-shade" />
          <div className="dbh-body">
            <p className="dbh-eyebrow dbh-r" style={{ '--d': 0 } as React.CSSProperties}>DevBay Technologies<i /></p>
            <Heading className="dbh-title dbh-r" style={{ '--d': 1, ...(slide.titleSize ? { '--ts': slide.titleSize } : {}) } as React.CSSProperties}>{slide.title.map((line, i) => <span key={i} className={`dbh-line${line.light ? ' dbh-light' : ''}`}>{line.parts.map((part, j) => <span key={j} className={part.accent ? 'dbh-accent' : undefined}>{part.text}</span>)}</span>)}</Heading>
            <p className="dbh-text dbh-r" style={{ '--d': 2, ...(slide.textWidth ? { '--tw': slide.textWidth } : {}) } as React.CSSProperties}>{slide.text}</p>
            <div className="dbh-actions dbh-r" style={{ '--d': 3 } as React.CSSProperties}>
              <Link className="dbh-btn dbh-btn-primary" href={slide.primary.href}>{slide.primary.label}{slide.primary.icon === 'arrow' ? <ArrowRight aria-hidden="true" /> : <ArrowUpRight className="dbh-small-arrow" aria-hidden="true" />}</Link>
              <Link className="dbh-btn dbh-btn-ghost" href={slide.secondary.href}><CirclePlay aria-hidden="true" />{slide.secondary.label}</Link>
            </div>
            <ul className="dbh-features dbh-r" style={{ '--d': 4 } as React.CSSProperties}>
              {slide.features.map(f => <li key={f.line1}><span className="dbh-icon"><FeatureIcon name={f.icon} /></span><span className="dbh-feature-text"><b>{f.line1}</b><span>{f.line2}</span></span></li>)}
            </ul>
          </div>
          {controls('dbh-controls-slide')}
        </SwiperSlide>;
      })}
    </Swiper>
    {controls('dbh-controls-global')}
    <SocialRail />
  </section>;
}
