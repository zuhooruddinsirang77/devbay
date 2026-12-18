import { Page, PageHero } from '@/components/sections/Page';
import { company } from '@/data/company';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Terms of Use', 'The terms that apply when you use the DevBay website.', '/terms');
export default function TermsPage() {
  return <Page><PageHero title="Terms of Use" lead="The terms that apply when you use this website." />
    <section className="px-sec"><div className="px-in px-prose">
      <h2>Website content</h2><p>This website describes DevBay’s services and work for general information. The scope, timeline, fees and deliverables of any project are agreed separately in writing. Sending an enquiry does not create a service agreement.</p>
      <h2>Figures and case studies</h2><p>Figures shown for clients and projects describe those organizations at the time the information was prepared, and may have changed since.</p>
      <h2>Names, logos and content</h2><p>Client names and logos belong to their respective owners. The other text, design and images on this website belong to DevBay or its licensors. Please ask before you reuse them.</p>
      <h2>Contact</h2><p>For questions about these terms, write to <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
    </div></section></Page>;
}
