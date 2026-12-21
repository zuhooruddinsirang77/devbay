'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Award, ChevronDown, Code, Cpu, Globe, Smartphone, Smile, Users } from 'lucide-react';
import { globalPresence, groupStats, type CountryKey } from '@/data/site';
import { Flag } from '@/components/ui/Flag';
import './group.css';

const DotGlobe = dynamic(() => import('@/components/sections/DotGlobe'), { ssr: false, loading: () => <div className="pg-globe" aria-hidden="true" /> });

const itemIcons = { code: Code, phone: Smartphone, cpu: Cpu } as const;
const statIcons = { globe: Globe, smile: Smile, users: Users, award: Award } as const;

/** Counts up once when scrolled into view; reduced motion shows the final figure straight away. */
function Stat({ value, suffix, label, icon }: { value: number; suffix: string; label: string; icon: keyof typeof statIcons }) {
  const ref = useRef<HTMLLIElement>(null), Icon = statIcons[icon];
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setShown(0);
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now(), duration = 1600;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: .6 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <li ref={ref} className="pg-stat">
    <Icon className="pg-stat-icon" aria-hidden="true" />
    <div><p className="pg-stat-value" aria-hidden="true">{shown}{suffix}</p>
    <p className="pg-stat-label"><span className="sr-only">{value}{suffix} </span>{label}</p></div>
  </li>;
}

type Country = (typeof globalPresence)[number];

/** One country's count line, project or service rows and the "view all" link. `ghost` is an invisible copy used only to hold the height. */
function CountryList({ country, ghost = false }: { country: Country; ghost?: boolean }) {
  return <>
    <p className="pg-count">{country.count !== undefined ? `${country.count} Projects` : country.items === globalPresence[0].items ? 'Projects' : 'Our Services'}</p>
    <ul>{country.items.map(p => { const Icon = itemIcons[p.icon]; return <li key={p.name}><Link href={p.href} tabIndex={ghost ? -1 : undefined}>
      <span className="pg-thumb">{p.image && !ghost ? <Image src={p.image} alt="" fill sizes="120px" /> : <Icon aria-hidden="true" />}</span>
      <span className="pg-proj"><strong>{p.name}<br />{p.kind}</strong><small>{p.tags}</small></span>
      <ArrowUpRight className="pg-proj-go" aria-hidden="true" />
    </Link></li>; })}</ul>
    <Link href={country.link.href} className="pg-all" tabIndex={ghost ? -1 : undefined}>{country.link.label} <ArrowUpRight aria-hidden="true" /></Link>
  </>;
}

/** One country per distinct list of items (the services list is shared by most countries). */
const sizers = globalPresence.filter((c, i, all) => all.findIndex(o => o.items === c.items) === i);

/** The globe tours the countries every TOUR_MS, and waits TOUR_IDLE after someone drags it or picks a country. */
const TOUR_MS = 3000, TOUR_IDLE = 8000;

export default function GroupEcosystem() {
  const [selected, setSelected] = useState<CountryKey>('pakistan');
  const [open, setOpen] = useState(true);
  const [touring, setTouring] = useState(false);
  const section = useRef<HTMLElement>(null), held = useRef(-1e9);
  /** Someone is exploring: stop the tour, and pick it up again after a quiet spell. */
  const hold = () => { held.current = performance.now(); };
  const pick = (key: CountryKey) => { hold(); setSelected(key); };
  // Tour: while the section is on screen the globe turns from one country to the next.
  useEffect(() => {
    const node = section.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0, live = true;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer); if (!live) return; setTouring(e.isIntersecting);
      if (e.isIntersecting) timer = window.setInterval(() => {
        if (document.hidden || performance.now() - held.current < TOUR_IDLE || node.querySelector('.pg-panel:hover, :focus-visible')) return;
        setSelected(k => globalPresence[(globalPresence.findIndex(c => c.key === k) + 1) % globalPresence.length].key);
      }, TOUR_MS);
    }, { threshold: .35 });
    io.observe(node);
    return () => { live = false; io.disconnect(); clearInterval(timer); };
  }, []);
  const country = globalPresence.find(c => c.key === selected)!;
  return <section id="group" ref={section} className="pg" aria-labelledby="group-title">
    <svg className="pg-mountains" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs><linearGradient id="pg-mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a5aa0" stopOpacity=".5" /><stop offset="1" stopColor="#0a1a38" stopOpacity="0" /></linearGradient></defs>
      <path d="M0 300V190l70-48 60 30 90-96 70 62 60-40 80 80 70-34 80 60 90-52 70 40 90-70 80 60 90-34 70 44 80-70 100 80 90-46 80 52 80-84 90 70 70-36 60 40 70-60V300Z" fill="url(#pg-mtn)" />
    </svg>

    <div className="pg-main">
      <div className="pg-copy">
        <p className="pg-eyebrow">Our Global Projects</p>
        <h2 id="group-title"><span className="slide-r">A Growing Technology</span> <em className="slide-l">Ecosystem</em></h2>
        <p className="pg-lede">Real-world projects that deliver digital transformation, innovation and measurable impact across Pakistan, the UK, Qatar, the United States, Australia and South Africa.</p>
        <Link href="/work" className="pg-cta">Explore Our Projects <ArrowUpRight aria-hidden="true" /></Link>
      </div>

      <div className="pg-visual" onPointerDown={hold}><DotGlobe selected={selected} onSelect={pick} /><p className="pg-hint" aria-hidden="true">Drag to rotate · tap a country</p></div>

      <div id="pg-panel" role="region" aria-label="Our work by country" aria-live={touring ? 'off' : 'polite'} className="pg-panel" data-open={open}>
        <button type="button" className="pg-panel-head" aria-expanded={open} aria-controls="pg-list" onClick={() => { hold(); setOpen(o => !o); }}>
          <Flag country={selected} className="pg-flag pg-flag-lg" />
          <span className="pg-panel-title">{country.name}{country.count !== undefined && <span className="pg-title-m"> Projects ({country.count})</span>}</span>
          <ChevronDown className="pg-chev" aria-hidden="true" />
        </button>
        {/* Every list sits in one grid cell, so the panel is always as tall as the tallest one and nothing around it moves when the country changes. */}
        <div className="pg-stage">
          <div id="pg-list" key={selected} className="pg-list">
            <CountryList country={country} />
          </div>
          {sizers.filter(c => c.items !== country.items).map(c => <div key={c.key} className="pg-list pg-ghost" aria-hidden="true"><CountryList country={c} ghost /></div>)}
        </div>
      </div>
    </div>

    <div className="pg-impact" id="impact">
      <p className="pg-impact-title">Our Impact<br /><em>in Numbers</em></p>
      <ul className="pg-stats">{groupStats.map(s => <Stat key={s.label} {...s} />)}</ul>
    </div>
  </section>;
}
