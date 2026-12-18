'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play, Video, X } from 'lucide-react';
import { featuredProjects } from '@/data/projects';
import { clientLogos, homeTestimonials } from '@/data/site';
import './home-sections.css';

const SLIDE_MS = 1800;

/** Slow 3D coverflow of client tiles: the centre tile faces front, the others curve away; advances by itself and pauses on hover / focus. */
export function TrustedBrands() {
  const n = clientLogos.length;
  const [nav, setNav] = useState({ active: 0, dir: 1 });
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLUListElement>(null), onScreen = useRef(true), swipe = useRef(0);
  const go = (dir: 1 | -1) => setNav(v => ({ active: (v.active + dir + n) % n, dir }));
  useEffect(() => {
    const el = stage.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { onScreen.current = e.isIntersecting; }); io.observe(el);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = paused ? 0 : window.setInterval(() => { if (onScreen.current && !document.hidden) setNav(v => ({ active: (v.active + 1) % n, dir: 1 })); }, reduce ? SLIDE_MS + 2000 : SLIDE_MS);
    return () => { io.disconnect(); if (timer) clearInterval(timer); };
  }, [paused, n]);
  return <section id="clients" className="hs hs-night hs-brands" aria-labelledby="brands-title" onPointerEnter={e => { if (e.pointerType === 'mouse') setPaused(true); }} onPointerLeave={() => setPaused(false)} onFocus={e => { if (e.target.matches(':focus-visible')) setPaused(true); }} onBlur={() => setPaused(false)}>
    <span className="hs-rule hs-rule-top" aria-hidden="true" /><span className="hs-rule hs-rule-bottom" aria-hidden="true" />
    <div className="hs-copy"><p className="hs-eyebrow hs-eyebrow-line">Our Clients</p><h2 id="brands-title"><span className="slide-r">Trusted by</span><br /><span className="slide-l">Leading <em>Brands</em><span className="hs-dot">.</span></span></h2><p className="hs-sub">We don’t deliver services. We build partnerships.</p></div>
    <ul className="hs-brand-stage" ref={stage} aria-label="Client brands" onTouchStart={e => { swipe.current = e.touches[0].clientX; }} onTouchEnd={e => { const dx = e.changedTouches[0].clientX - swipe.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}>
      {clientLogos.map((b, i) => {
        const d = ((i - nav.active + n / 2 + n) % n) - n / 2, c = Math.max(-2, Math.min(2, d));
        const enters = (nav.dir === 1 && d === 2) || (nav.dir === -1 && d === -2);
        return <li key={b.name} data-active={d === 0} data-enter={enters} aria-hidden={Math.abs(d) > 2} style={{ '--c': c, '--k': Math.abs(c), opacity: Math.abs(d) > 2 ? 0 : undefined } as React.CSSProperties}><Image src={b.src} alt={b.name} width={b.w} height={b.h} sizes="240px" /></li>;
      })}
    </ul>
    <div className="hs-dots">{clientLogos.map((b, i) => <button key={b.name} type="button" aria-label={`Show ${b.name}`} aria-current={i === nav.active} onClick={() => setNav(v => ({ active: i, dir: i > v.active ? 1 : -1 }))} />)}</div>
    <div className="hs-arrows">
      <button type="button" className="hs-round" aria-label="Previous brand" data-on="true" onClick={() => go(-1)}><ArrowLeft aria-hidden="true" /></button>
      <button type="button" className="hs-round" aria-label="Next brand" data-on="true" onClick={() => go(1)}><ArrowRight aria-hidden="true" /></button>
    </div>
  </section>;
}

/** Back-face colours in mosaic order. */
const BACKS = ['white', 'navy', 'aqua', 'white', 'navy'] as const;

/** Portfolio mosaic: two wide tiles over three. Tiles turn on their diagonal: on hover / keyboard focus with a pointer (CSS),
 *  on tap with touch, where opening one closes the other. */
export function SelectedProjects() {
  const [flipped, setFlipped] = useState<string | null>(null);
  const tap = (name: string) => { if (!matchMedia('(hover: hover)').matches) setFlipped(name); };
  return <section id="projects" className="hs hs-dark hs-portfolio" aria-labelledby="projects-title">
    <div className="hp-head">
      <h2 id="projects-title"><span className="slide-r">Our</span> <strong className="slide-l">Portfolio</strong></h2>
      <p className="hp-sub slide-fade">A showcase of <b>real solutions</b> we&apos;ve built to drive growth and create <b>lasting impact.</b></p>
    </div>
    <ul className="hp-grid" aria-label="Selected projects">
      {featuredProjects.map((t, i) => {
        const [first, ...others] = t.name.split(' '), open = flipped === t.name;
        return <li key={t.name} className="hp-tile" data-wide={i < 2} data-flipped={open} style={{ '--i': i < 2 ? i : i - 2 } as React.CSSProperties}>
          <div className="hp-flip">
            <div className="hp-face hp-front">
              <Image src={t.cover} alt="" fill sizes={i < 2 ? '(max-width: 600px) 92vw, 48vw' : '(max-width: 600px) 92vw, (max-width: 1023px) 48vw, 32vw'} />
              <span className="hp-shade" />
              <span className="hp-label"><strong>{t.name}</strong><small>{t.category}</small></span>
              <button type="button" className="hp-flipbtn" aria-expanded={open} aria-label={`${t.name}: show details`} onClick={() => tap(t.name)} />
            </div>
            <div className="hp-face hp-back" data-tone={BACKS[i % BACKS.length]}>
              <button type="button" className="hp-close" aria-label={`Close ${t.name} details`} onClick={() => setFlipped(null)}><X aria-hidden="true" /></button>
              <h3>{first}{others.length > 0 && <> <em>{others.join(' ')}</em></>}</h3>
              <p className="hp-back-tag">{t.category}</p>
              <p className="hp-back-sum">{t.summary}</p>
              {t.stats.length > 0 && <dl className="hp-figures">{t.stats.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>}
              <Link href={`/work/${t.slug}`} className="hp-more" aria-label={`View case study: ${t.name}`}>View Case Study</Link>
            </div>
          </div>
        </li>;
      })}
    </ul>
    <Link href="/work" className="hp-all">View All Projects <ArrowRight aria-hidden="true" /></Link>
  </section>;
}

/** YouTube / Vimeo links become embeds; anything else is treated as a direct video file. */
function embedUrl(url: string) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/), vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`;
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  return null;
}

/** Card tints, cycled per story (purple, orange, green). */
const TINTS = ['168 126 214', '232 134 78', '122 196 168'] as const;

/** Three portrait story cards: the active one centred and upright, its neighbours tilted either side. Advances by itself, pauses on hover / focus. */
export function TestimonialBand() {
  const items = homeTestimonials, n = items.length, many = n > 1;
  const [active, setActive] = useState(0), [paused, setPaused] = useState(false), [playing, setPlaying] = useState<number | null>(null), [soon, setSoon] = useState<number | null>(null);
  const flashSoon = (i: number) => { setSoon(i); window.setTimeout(() => setSoon(null), 2200); };
  const show = (next: number) => { setPlaying(null); setActive((next + n) % n); };
  useEffect(() => {
    if (!many || paused || playing !== null) return;
    const timer = window.setInterval(() => { if (!document.hidden) setActive(a => (a + 1) % n); }, 8000);
    return () => clearInterval(timer);
  }, [many, paused, playing, n]);
  return <section id="testimonials" className="hs hs-vt" aria-labelledby="voices-title" onPointerEnter={e => { if (e.pointerType === 'mouse') setPaused(true); }} onPointerLeave={() => setPaused(false)} onFocus={e => { if (e.target.matches(':focus-visible')) setPaused(true); }} onBlur={() => setPaused(false)}>
    <div className="vt-panel">
      <h2 id="voices-title"><span className="slide-r">What Our</span> <span className="slide-l">Clients Say</span></h2>
      <p className="vt-sub slide-fade">Hear directly from the founders and business owners who build with DevBay.</p>
      <ul className="vt-stage" aria-label="Client stories">
        {items.map((t, i) => {
          const d = (i - active + n) % n, pos = d === 0 ? 'active' : d === 1 ? 'next' : d === n - 1 ? 'prev' : 'hidden';
          const first = t.name.split(' ')[0];
          return <li key={t.name} className="vt-item" data-pos={pos} inert={pos !== 'active'} aria-hidden={pos !== 'active'}>
            <figure className="vt-card" style={{ '--tint': TINTS[i % TINTS.length] } as React.CSSProperties}>
              <div className="vt-media">
                {playing === i && t.videoUrl
                  ? (embedUrl(t.videoUrl) ? <iframe src={embedUrl(t.videoUrl)!} title={`${t.name}: client story`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /> : <video src={t.videoUrl} poster={t.image} controls autoPlay playsInline />)
                  : t.image ? <Image src={t.image} alt="" fill sizes="(max-width: 720px) 86vw, 26vw" /> : <span className="hs-initials" aria-hidden="true">{t.name.split(' ').map(w => w[0]).slice(0, 2).join('')}</span>}
              </div>
              {playing !== i && <>
                <span className="vt-tint" aria-hidden="true" />
                <span className="vt-notch" aria-hidden="true" />
                <button type="button" className="vt-play" aria-label={t.videoUrl ? `Play ${t.name}’s story` : `${t.name}’s video is coming soon`} onClick={() => (t.videoUrl ? setPlaying(i) : flashSoon(i))}><Play aria-hidden="true" /></button>
                {soon === i && <span className="hs-soon" role="status">Video coming soon</span>}
                <figcaption className="vt-text">
                  <strong>{t.name}</strong>
                  <span className="vt-role">{t.role}</span>
                  <small>{t.company}</small>
                  <blockquote><p>“{t.quote}”</p></blockquote>
                  <button type="button" className="vt-cta" onClick={() => (t.videoUrl ? setPlaying(i) : flashSoon(i))}>Watch {first}&apos;s story <Video aria-hidden="true" /></button>
                </figcaption>
              </>}
            </figure>
          </li>;
        })}
      </ul>
      {many && <div className="vt-controls">
        <button type="button" className="vt-arrow" aria-label="Previous story" onClick={() => show(active - 1)}><ArrowLeft aria-hidden="true" /></button>
        <span className="vt-dots">{items.map((t, i) => <button key={t.name} type="button" aria-label={`Show story from ${t.name}`} aria-current={i === active} onClick={() => show(i)} />)}</span>
        <button type="button" className="vt-arrow" aria-label="Next story" onClick={() => show(active + 1)}><ArrowRight aria-hidden="true" /></button>
      </div>}
    </div>
  </section>;
}
