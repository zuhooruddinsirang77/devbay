import { BadgeCheck, Handshake, ShieldCheck, Users } from 'lucide-react';
import { ButtonLink, Page, PageHero, SectionHead, Stats } from '@/components/sections/Page';
import { company, companyStats, founderMessage, story } from '@/data/company';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Careers', 'Join a team of more than 200 people building digital products for clients around the world.', '/careers');
const icons = [Handshake, BadgeCheck, ShieldCheck, Users];
export default function CareersPage() {
  return <Page>
    <PageHero title="Build what’s next" accent="with DevBay." lead="We recruit only from the top 10% of the market. If you are a curious engineer, designer or product thinker, we would like to hear from you.">
      <div className="px-btns"><a className="px-btn" href={`mailto:${company.email}?subject=${encodeURIComponent('Joining DevBay')}`}>Email Your CV</a><ButtonLink href="/about" line>Meet the Team</ButtonLink></div>
    </PageHero>
    <section className="px-sec" aria-labelledby="culture"><div className="px-in px-split"><h2 id="culture"><span className="slide-r">How we</span> <em className="slide-l">work together</em></h2>
      <div><p className="px-big">{founderMessage[0]}</p><ul className="px-values" aria-label="Our values">{story.values.map((v, i) => { const Icon = icons[i]; return <li key={v}><Icon aria-hidden="true" />{v}</li>; })}</ul></div></div></section>
    <section className="px-sec px-band" aria-labelledby="numbers"><div className="px-in"><SectionHead id="numbers" title="DevBay" accent="in numbers" /><Stats items={companyStats} /></div></section>
  </Page>;
}
