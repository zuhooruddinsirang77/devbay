import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { CheckList, Page, PageCta, Stats } from '@/components/sections/Page';
import { getProject, projects } from '@/data/projects';
import { pageMetadata } from '@/lib/metadata';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params, p = getProject(slug); return p ? pageMetadata(p.name, p.summary, `/work/${slug}`) : {}; }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, project = getProject(slug); if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <Page>
    <section className="px-hero"><div className="px-in px-hero-grid">
      <div>
        <Link href="/work" className="px-crumb"><ArrowLeft aria-hidden="true" /> All projects</Link>
        <h1>{project.name}</h1><p className="px-lead">{project.summary}</p>
        <ul className="px-meta"><li>{project.category}</li><li>{project.industry}</li></ul>
      </div>
      <div className="px-cover" style={{ background: project.color }}><Image src={project.cover} alt={project.coverAlt} fill sizes="(max-width: 899px) 94vw, 640px" priority /></div>
    </div></section>
    {project.stats.length > 0 && <section className="px-in" style={{ paddingTop: 'clamp(36px, 4vw, 64px)' }} aria-label="Key figures"><Stats items={project.stats} note={project.statsNote} /></section>}
    <section className="px-sec" aria-labelledby="overview"><div className="px-in px-split">
      <div><div className="px-logo"><Image src={project.logo.src} alt={`${project.name} logo`} width={project.logo.w} height={project.logo.h} sizes="180px" /></div><h2 id="overview"><span className="slide-r">About</span> <em className="slide-l">the project</em></h2></div>
      <div>
        <div className="px-body">{project.overview.map(p => <p key={p}>{p}</p>)}</div>
        {project.highlights?.map(h => <div className="px-high" key={h.title}><h3>{h.title}</h3><CheckList className="" items={h.items} /></div>)}
      </div>
    </div></section>
    <section className="px-sec" style={{ paddingTop: 0 }} aria-label="Next project"><div className="px-in"><Link href={`/work/${next.slug}`} className="px-next">
      <div><span>Next project</span><h2>{next.name}</h2><p>{next.summary}</p></div><div className="px-shot"><Image src={next.cover} alt="" fill sizes="(max-width: 599px) 92vw, 340px" /></div>
    </Link></div></section>
    <PageCta />
  </Page>;
}
