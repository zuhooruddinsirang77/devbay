import { ButtonLink, Page, PageHero } from '@/components/sections/Page';
export default function NotFound() {
  return <Page><PageHero title="We can’t find" accent="that page." lead="It may have moved, or the address may be mistyped."><div className="px-btns"><ButtonLink href="/">Back to Home</ButtonLink><ButtonLink href="/work" line>See Our Work</ButtonLink></div></PageHero></Page>;
}
