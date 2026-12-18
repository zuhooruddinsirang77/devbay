import ContactForm from '@/components/ContactForm';
import { Page } from '@/components/sections/Page';
import { company } from '@/data/company';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Contact', 'Talk to DevBay about your next product, platform or business challenge. Offices in Boston and Islamabad.', '/contact');
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return <Page><section className="px-hero"><div className="px-in px-contact">
    <div>
      <h1>Tell us what <em>you want to build.</em></h1>
      <p className="px-lead">Have an idea, a challenge or a product that needs to grow? Send us the details, or write to us directly.</p>
      <dl className="px-ways">
        <div><dt>Email</dt><dd><a className="px-link" href={`mailto:${company.email}`}>{company.email}</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a className="px-link" href={company.linkedin} target="_blank" rel="noreferrer">DevBay Technologies<span className="sr-only"> on LinkedIn (opens in a new tab)</span></a></dd></div>
        {company.offices.map(o => <div key={o.city}><dt>{o.city}</dt><dd><address>{o.lines.map(l => <span key={l}>{l}<br /></span>)}{o.country}</address></dd></div>)}
      </dl>
    </div>
    <ContactForm initialService={service} />
  </div></section></Page>;
}
