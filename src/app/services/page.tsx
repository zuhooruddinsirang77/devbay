import Image from 'next/image';
import Link from 'next/link';
import { ButtonLink, CheckList, Page, PageCta, PageHero, SectionHead } from '@/components/sections/Page';
import { industries, techStack, whiteLabelProducts } from '@/data/company';
import { services } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Services', 'Websites and software, mobile apps, AI agents, blockchain, consultancy, growth partnership, resource augmentation and white-label products.', '/services');

export default function ServicesPage() {
  return <Page>
    <PageHero title="We don’t deliver services." accent="We build partnerships." lead="We bridge the gap between vision and execution, with high-impact technical solutions designed to scale your business and streamline your operations." />
    <section className="px-sec" aria-labelledby="core"><div className="px-in">
      <SectionHead id="core" title="Core" accent="services" />
      <ul className="px-svc">{services.map((s, i) => <li key={s.slug} className="px-rise" style={{ '--i': i % 4 } as React.CSSProperties}><Link href={`/services/${s.slug}`}><span className="px-svc-shot"><Image src={`/images/services/${s.slug}.webp`} alt="" fill sizes="(max-width: 599px) 92vw, (max-width: 1099px) 46vw, 325px" /></span><h3>{s.title}</h3><p>{s.short}</p></Link></li>)}</ul>
    </div></section>
    <section className="px-sec px-band" aria-labelledby="industries"><div className="px-in">
      <SectionHead id="industries" title="Industries" accent="we work in" />
      <ul className="px-inds">{industries.map(i => <li key={i.name}><figure><Image src={i.image} alt="" fill sizes="(max-width: 599px) 30vw, (max-width: 1099px) 24vw, 172px" /></figure><p>{i.name}</p></li>)}</ul>
    </div></section>
    <section className="px-sec" aria-labelledby="products"><div className="px-in">
      <SectionHead id="products" title="White-label" accent="products">Twelve ready-made products you can launch under your own brand, adapted to your market.</SectionHead>
      <CheckList className="px-list" items={whiteLabelProducts} />
      <div className="px-btns"><ButtonLink href="/services/white-labeling" line>About White Labeling</ButtonLink></div>
    </div></section>
    <section className="px-sec" style={{ paddingTop: 0 }} aria-labelledby="stack"><div className="px-in">
      <SectionHead id="stack" title="Our tech" accent="stack" />
      <dl className="px-stack">{techStack.map(t => <div key={t.group}><dt>{t.group}</dt><dd>{t.items.map(i => <span key={i}>{i}</span>)}</dd></div>)}</dl>
    </div></section>
    <PageCta />
  </Page>;
}
