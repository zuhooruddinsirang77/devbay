import { BadgeCheck, Handshake, ShieldCheck, Users } from 'lucide-react';
import { ButtonLink, Page, PageCta, PageHero, PersonCard, SectionHead, Stats } from '@/components/sections/Page';
import { advisors, companyStats, differentiators, founderMessage, founders, story, team } from '@/data/company';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('About Us', 'Meet DevBay: a technology partner with 200+ team members and 400+ IT projects delivered globally.', '/about');
const valueIcons = [Handshake, BadgeCheck, ShieldCheck, Users];

export default function AboutPage() {
  return <Page>
    <PageHero title="Where ideas meet" accent="excellence." lead={story.lead}>
      <div className="px-btns"><ButtonLink href="/work">See Our Work</ButtonLink><ButtonLink href="/services" line>Explore Our Services</ButtonLink></div>
    </PageHero>
    <section className="px-sec" aria-labelledby="story"><div className="px-in">
      <div className="px-split">
        <h2 id="story"><span className="slide-r">More than developers.</span> <em className="slide-l">Long-term partners.</em></h2>
        <div><p className="px-big">{story.text}</p>
          <ul className="px-values" aria-label="Our values">{story.values.map((v, i) => { const Icon = valueIcons[i]; return <li key={v}><Icon aria-hidden="true" />{v}</li>; })}</ul></div>
      </div>
    </div></section>
    <section className="px-in" aria-label="DevBay in numbers"><Stats items={companyStats} /></section>
    <section className="px-sec" aria-labelledby="apart"><div className="px-in">
      <SectionHead id="apart" title="What sets us" accent="apart" />
      <div className="px-diff">
        <div className="px-diff-lead"><strong><small>Top</small>10%</strong><p>We recruit only from the top 10% of the market.</p></div>
        <ul>{differentiators.map(d => <li key={d.title}><h3>{d.title}</h3><p>{d.text}</p></li>)}</ul>
      </div>
    </div></section>
    <section className="px-sec px-band" aria-labelledby="founders"><div className="px-in px-split">
      <ul className="px-founders">{founders.map(p => <PersonCard key={p.name} person={p} sizes="(max-width: 899px) 45vw, 290px" />)}</ul>
      <div><h2 id="founders"><span className="slide-r">A message from</span> <em className="slide-l">our founders</em></h2>
        <blockquote className="px-quote" style={{ marginTop: 28 }}>{founderMessage.map(m => <p key={m} className="px-big">{m}</p>)}</blockquote></div>
    </div></section>
    <section className="px-sec" aria-labelledby="team"><div className="px-in">
      <SectionHead id="team" title="The people behind" accent="the work">The leads you will work with, backed by a team of more than 200.</SectionHead>
      <ul className="px-team">{team.map(p => <PersonCard key={p.name} person={p} sizes="(max-width: 599px) 45vw, (max-width: 1099px) 30vw, 256px" />)}</ul>
    </div></section>
    <section className="px-sec" style={{ paddingTop: 0 }} aria-labelledby="advisors"><div className="px-in">
      <SectionHead id="advisors" title="Advisory" accent="board" />
      <ul className="px-advisors">{advisors.map(p => <PersonCard key={p.name} person={p} sizes="180px" />)}</ul>
    </div></section>
    <PageCta />
  </Page>;
}
