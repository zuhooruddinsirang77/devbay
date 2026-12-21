'use client';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Brand from '@/components/ui/Brand';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { mobileNavigation, navigation } from '@/data/site';

/** Same source of truth as ThemeToggle: <html data-theme>. */
const subscribeTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};
const isLight = () => document.documentElement.dataset.theme === 'light';

export default function Header() {
  const path = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const light = useSyncExternalStore(subscribeTheme, isLight, () => false);
  // Light theme: the white bar is always shown (the hero's own dark nav row is hidden in CSS).
  const visible = path !== '/' || pastHero || light;
  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero || path !== '/') return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0, rootMargin: '-85px 0px 0px 0px' });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [path]);
  useEffect(() => {
    const openFromHero = () => setOpen(true);
    window.addEventListener('devbay:open-menu', openFromHero);
    return () => window.removeEventListener('devbay:open-menu', openFromHero);
  }, []);
  useEffect(() => {
    if (!open) return;
    const modal = dialog.current;
    const trigger = toggle.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modal?.showModal();
    return () => { modal?.close(); document.body.style.overflow = previousOverflow; trigger?.focus(); };
  }, [open]);
  return <>
    <header className={`header ${visible ? 'header-visible' : ''}`} inert={!visible} aria-hidden={!visible}>
      <div className="header-inner"><Brand /><nav aria-label="Main navigation">{navigation.map(item => <Link key={item.href} href={item.href} aria-current={path === item.href ? 'page' : undefined}>{item.label}</Link>)}</nav><ThemeToggle className="header-theme" /><Link className="header-cta" href="/contact">Get in Touch <ArrowUpRight size={16} /></Link><button className="menu-toggle" ref={toggle} onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-navigation"><Menu /></button></div>
    </header>
    <dialog id="mobile-navigation" ref={dialog} className="mobile-menu" onCancel={() => setOpen(false)} aria-label="Main navigation">
      <div className="mobile-menu-top"><Brand /><ThemeToggle className="menu-theme" /><button onClick={() => setOpen(false)} aria-label="Close navigation"><X /></button></div>
      <nav>{mobileNavigation.map((item, i) => <Link key={item.href} href={item.href} style={{ '--i': i } as React.CSSProperties} onClick={() => setOpen(false)}><span>0{i + 1}</span>{item.label}<ArrowUpRight /></Link>)}</nav>
      <Link className="button" href="/contact" onClick={() => setOpen(false)}>Get in Touch <ArrowUpRight size={18} /></Link>
    </dialog>
  </>;
}
