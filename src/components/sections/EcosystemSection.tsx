'use client';
import dynamic from 'next/dynamic';
import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Globe2, Layers, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { ecosystem } from '@/data/site';
import { BrandMark } from '@/components/ui/Brand';
const Globe = dynamic(() => import('@/components/three/OrbitalGlobe'), { ssr: false });
export class GlobeBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}
export function StaticGlobe() {
  return <svg viewBox="0 0 600 600" className="static-globe" fill="none" aria-hidden="true"><defs><radialGradient id="sphere-light" cx=".35" cy=".25"><stop stopColor="#167d80" /><stop offset="1" stopColor="#02292e" /></radialGradient><radialGradient id="atmosphere"><stop stopColor="#20bdb4" stopOpacity=".25" /><stop offset="1" stopColor="#20bdb4" stopOpacity="0" /></radialGradient><clipPath id="globe-clip"><circle cx="300" cy="300" r="195" /></clipPath></defs><circle cx="300" cy="300" r="290" fill="url(#atmosphere)" /><circle cx="300" cy="300" r="195" fill="url(#sphere-light)" stroke="#2cc9bd" strokeOpacity=".6" /><g clipPath="url(#globe-clip)" stroke="#4ae0cd" strokeOpacity=".25">{[35, 75, 120, 160, 190].map(r => <ellipse key={r} cx="300" cy="300" rx={r} ry="195" />)}{[135, 185, 240, 300, 360, 415, 465].map((y, i) => <ellipse key={y} cx="300" cy={y} rx={125 + (3 - Math.abs(i - 3)) * 24} ry="19" />)}</g><g stroke="#85e9dc" strokeWidth="1.3"><ellipse cx="300" cy="300" rx="269" ry="79" transform="rotate(-25 300 300)" /><ellipse cx="300" cy="300" rx="246" ry="100" transform="rotate(48 300 300)" /><ellipse cx="300" cy="300" rx="232" ry="135" transform="rotate(-65 300 300)" /></g>{[[90, 388], [458, 182], [425, 465], [184, 105]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="12" fill="#36d7c2" opacity=".12" /><circle cx={x} cy={y} r="4" fill="#9cf9df" /></g>)}</svg>;
}
export default function EcosystemSection() {
  const [active, setActive] = useState(0), [render3D, setRender3D] = useState(false), [paused, setPaused] = useState(false);
  const visual = useRef<HTMLDivElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    if (!visual.current || !matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return;
    const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2');
    if (!context) return;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    const observer = new IntersectionObserver(([entry]) => setRender3D(entry.isIntersecting), { rootMargin: '100px' });
    observer.observe(visual.current); return () => observer.disconnect();
  }, []);
  const item = ecosystem[active];
  return <section id="ecosystem" className="ecosystem section dark-section"><div className="wrap"><div className="ecosystem-top"><p className="eyebrow light"><span />OUR ECOSYSTEM</p><p className="section-aside">Independent thinking.<br />Connected possibilities.</p></div><div className="ecosystem-layout"><div className="ecosystem-copy"><h1>Connected by<br />innovation.<br /><em>United by purpose.</em></h1><p>An interconnected ecosystem of businesses, capabilities and ideas, working together to create meaningful digital impact.</p><div className="ecosystem-tabs" role="tablist" aria-label="Explore our capabilities">{ecosystem.map((node, index) => { const Icon = [Layers, Globe2, TrendingUp][index]; return <button key={node.id} role="tab" id={`ecosystem-tab-${index}`} aria-selected={active === index} aria-controls="ecosystem-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => { if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) { event.preventDefault(); const next = event.key === 'Home' ? 0 : event.key === 'End' ? ecosystem.length - 1 : (active + (event.key === 'ArrowRight' ? 1 : -1) + ecosystem.length) % ecosystem.length; setActive(next); document.getElementById(`ecosystem-tab-${next}`)?.focus(); } }}><Icon size={18} />{node.name}<ArrowUpRight size={16} /></button>; })}</div></div><div className="globe-visual" ref={visual}><StaticGlobe />{render3D && <div className="live-globe"><GlobeBoundary><Globe paused={paused} /></GlobeBoundary></div>}<button className="globe-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? "Play globe rotation" : "Pause globe rotation"}>{paused ? "Play rotation" : "Pause rotation"}</button><span className="globe-center"><BrandMark /><span>DEVBAY<small>A CONNECTED ECOSYSTEM</small></span></span><span className="globe-orbit-label label-one">PRODUCTS</span><span className="globe-orbit-label label-two">PLATFORMS</span><span className="globe-orbit-label label-three">GROWTH</span></div></div><div id="ecosystem-panel" role="tabpanel" aria-labelledby={`ecosystem-tab-${active}`} className="ecosystem-panel"><AnimatePresence mode="wait" initial={false}><motion.div key={item.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .2 }}><span className="eyebrow">{item.tag}</span><h3 role="heading" aria-level={2}>{item.name}</h3><p>{item.text}</p><div className="capability-tags">{item.capabilities.map(c => <span key={c}>{c}</span>)}</div><Link className="text-link" href={item.href}>Explore this capability <ArrowUpRight size={17} /></Link></motion.div></AnimatePresence></div></div></section>;
}
