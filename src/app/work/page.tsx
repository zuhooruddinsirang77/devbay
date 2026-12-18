import { Page, PageCta, PageHero, ProjectGrid } from '@/components/sections/Page';
import { projects } from '@/data/projects';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Our Work', 'Client work in retail, banking, agriculture, travel, logistics and health care, from Friends Corporation to SadaPay and Bakhabar Kissan.', '/work');
export default function WorkPage() {
  return <Page>
    <PageHero title="Work that keeps" accent="businesses moving." lead="Platforms and apps used in retail, banking, agriculture, travel, logistics and health care." />
    <section className="px-sec" aria-label="Projects"><div className="px-in"><ProjectGrid projects={projects} level="h2" /></div></section>
    <PageCta title="Your project" accent="could be next." />
  </Page>;
}
