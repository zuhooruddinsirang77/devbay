import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { company, type Person } from '@/data/company';
import type { Project } from '@/data/projects';
import '@/app/profile.css';

/** Shared building blocks for the inner pages. Styles: src/app/profile.css (.px). */
export function Page({ children }: { children: React.ReactNode }) { return <div className="px">{children}</div>; }

export function ButtonLink({ href, children, line = false }: { href: string; children: React.ReactNode; line?: boolean }) {
  return <Link href={href} className="px-btn" data-kind={line ? 'line' : undefined}>{children}<ArrowUpRight aria-hidden="true" /></Link>;
}

export function PageHero({ title, accent, lead, children, aside }: { title: string; accent?: string; lead?: string; children?: React.ReactNode; aside?: React.ReactNode }) {
  const copy = <div><h1>{title}{accent && <> <em>{accent}</em></>}</h1>{lead && <p className="px-lead">{lead}</p>}{children}</div>;
  return <section className="px-hero"><div className={aside ? 'px-in px-hero-grid' : 'px-in'}>{copy}{aside}</div></section>;
}

/** Heading split in two halves that slide together on scroll (motion.css), with optional intro text beside it. */
export function SectionHead({ id, title, accent, children }: { id?: string; title: string; accent?: string; children?: React.ReactNode }) {
  return <div className="px-head"><h2 id={id}><span className="slide-r">{title}</span>{accent && <> <em className="slide-l">{accent}</em></>}</h2>{children && <p>{children}</p>}</div>;
}

export function Stats({ items, note }: { items: readonly { value: string; label: string }[]; note?: string }) {
  return <><dl className="px-stats">{items.map(s => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>{note && <p className="px-note">{note}</p>}</>;
}

export function PersonCard({ person, sizes }: { person: Person; sizes: string }) {
  return <li className="px-person"><figure><Image src={person.image} alt="" fill sizes={sizes} /></figure><div><h3>{person.name}</h3><p>{person.role}</p>
    {person.linkedin && <a className="px-link" href={person.linkedin} target="_blank" rel="noreferrer" aria-label={`${person.name} on LinkedIn (opens in a new tab)`}>LinkedIn <ArrowUpRight aria-hidden="true" /></a>}</div></li>;
}

export function ProjectGrid({ projects, cols = 2, level: Name = 'h3' }: { projects: Project[]; cols?: 2 | 3; level?: 'h2' | 'h3' }) {
  return <ul className="px-work" data-cols={cols}>{projects.map((p, i) => <li key={p.slug} className="px-rise" style={{ '--i': i % cols } as React.CSSProperties}><Link href={`/work/${p.slug}`}>
    <div className="px-shot"><Image src={p.cover} alt="" fill sizes={cols === 2 ? '(max-width: 599px) 92vw, 670px' : '(max-width: 599px) 92vw, 440px'} /></div>
    <div className="px-work-row"><Name>{p.name}</Name><span>{p.category}</span></div><p>{p.summary}</p>
  </Link></li>)}</ul>;
}

export function CheckList({ items, className }: { items: readonly string[]; className: string }) {
  return <ul className={className}>{items.map(i => <li key={i}><Check aria-hidden="true" />{i}</li>)}</ul>;
}

export function PageCta({ title = 'Let’s build', accent = 'what’s next.', text = 'Tell us what you want to launch or improve, and we will help you plan, design and build it.', href = '/contact', label = 'Get in Touch' }: { title?: string; accent?: string; text?: string; href?: string; label?: string }) {
  return <section className="px-sec px-band px-cta" aria-label="Contact DevBay"><div className="px-in"><div><h2><span className="slide-r">{title}</span> <em className="slide-l">{accent}</em></h2><p>{text}</p></div>
    <div className="px-btns"><ButtonLink href={href}>{label}</ButtonLink><a className="px-btn" data-kind="line" href={`mailto:${company.email}`}>{company.email}</a></div></div></section>;
}
