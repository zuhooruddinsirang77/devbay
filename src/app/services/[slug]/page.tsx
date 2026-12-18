import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ButtonLink, CheckList, Page, PageCta, ProjectGrid, SectionHead } from '@/components/sections/Page';
import { whiteLabelProducts } from '@/data/company';
import { projects } from '@/data/projects';
import { services } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

/** Work shown on a service page, only where the Corporate Profile supports the link. */
const related: Partial<Record<(typeof services)[number]['slug'], string[]>> = {
  'website-software': ['friends-corporation', 'mr-daze', 'dialboxx'],
  'mobile-application': ['bakhabar-kissan', 'jazz-mosafir', 'farm-to-home'],
  'ai-agents': ['nuraxi', 'dialboxx'],
  consultancy: ['sadapay', 'belobaba', 'soneri-digital-bank'],
  'growth-partnership': ['nuraxi', 'belobaba'],
};

export const dynamicParams = false;
export function generateStaticParams() { return services.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params, s = services.find(s => s.slug === slug); return s ? pageMetadata(s.title, s.description, `/services/${slug}`) : {}; }

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, service = services.find(s => s.slug === slug); if (!service) notFound();
  const work = (related[service.slug] ?? []).flatMap(s => projects.filter(p => p.slug === s)), others = services.filter(s => s !== service);
  return <Page>
    <section className="px-hero"><div className="px-in px-hero-grid">
      <div><Link href="/services" className="px-crumb"><ArrowLeft aria-hidden="true" /> All services</Link><h1>{service.title}</h1><p className="px-lead">{service.description}</p>
        <div className="px-btns"><ButtonLink href={`/contact?service=${service.slug}`}>Discuss Your Project</ButtonLink></div></div>
      <div className="px-cover" data-scene=""><Image src={`/images/services/${service.slug}.webp`} alt="" fill sizes="(max-width: 899px) 94vw, 640px" priority /></div>
    </div></section>
    <section className="px-sec" aria-labelledby="caps"><div className="px-in px-split"><h2 id="caps"><span className="slide-r">What we</span> <em className="slide-l">can do for you</em></h2><CheckList className="px-caps" items={service.capabilities} /></div></section>
    {service.slug === 'white-labeling' && <section className="px-sec px-band" aria-labelledby="products"><div className="px-in"><SectionHead id="products" title="Ready-made" accent="products">Each one can carry your name, your colors and the features your market needs.</SectionHead><CheckList className="px-list" items={whiteLabelProducts} /></div></section>}
    {work.length > 0 && <section className="px-sec px-band" aria-labelledby="related"><div className="px-in"><SectionHead id="related" title="Related" accent="work" /><ProjectGrid projects={work} cols={3} /></div></section>}
    <section className="px-sec" aria-labelledby="others"><div className="px-in"><SectionHead id="others" title="Other" accent="services" />
      <ul className="px-list">{others.map(s => <li key={s.slug}><Link className="px-link" href={`/services/${s.slug}`}>{s.title} <ArrowUpRight aria-hidden="true" /></Link></li>)}</ul></div></section>
    <PageCta href={`/contact?service=${service.slug}`} />
  </Page>;
}
