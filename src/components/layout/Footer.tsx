import Image from 'next/image';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { company } from '@/data/company';
import { services, socialLinks } from '@/data/site';
import { SocialIcon } from '@/components/ui/SocialIcons';
import ThemeToggle from '@/components/ui/ThemeToggle';
import './footer.css';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Ecosystem', href: '/ecosystem' },
  { label: 'Portfolio', href: '/work' },
  { label: 'Clients', href: '/#clients' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Careers', href: '/careers' },
];

export default function Footer() {
  return <footer className="ft">
    <div className="ft-beam" aria-hidden="true"><div className="ft-beam-run"><span /><span /></div></div>
    <div className="ft-grid">
      <div className="ft-brand">
        <Link href="/" aria-label="DevBay Technologies home"><Image src="/brand/devbay-logo.png" alt="DevBay" width={1129} height={298} /></Link>
        <p>We don’t deliver services. We build partnerships.</p>
        <ul className="ft-social">{socialLinks.map(l => <li key={l.id}>{l.href
          ? <a href={l.href} target="_blank" rel="noreferrer" aria-label={`DevBay on ${l.label} (opens in a new tab)`}><SocialIcon id={l.id} /></a>
          : <a role="img" aria-label={`${l.label} (coming soon)`} title={l.label}><SocialIcon id={l.id} /></a>}</li>)}</ul>
      </div>
      <nav aria-label="Quick links"><h2>Quick Links</h2><ul>{quickLinks.map(l => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}</ul></nav>
      <nav aria-label="Our services"><h2>Our Services</h2><ul>{services.map(s => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul></nav>
      <div className="ft-contact"><h2>Get in Touch</h2><a className="ft-mail" href={`mailto:${company.email}`}>{company.email}</a>{company.offices.map(o => <address key={o.city}><strong>{o.city}</strong>{o.lines[0]}<br />{o.lines[1]}, {o.country}</address>)}<Link href="/contact" className="ft-cta">Start a conversation <ArrowUpRight aria-hidden="true" /></Link></div>
    </div>
    <div className="ft-bottom">
      <span>© {new Date().getFullYear()} DevBay Technologies. All rights reserved.</span>
      <div><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link><a href="#top" className="ft-top">Back to top <ArrowUp aria-hidden="true" /></a><ThemeToggle className="ft-theme" /></div>
    </div>
  </footer>;
}
