import { Page, PageHero } from '@/components/sections/Page';
import { company } from '@/data/company';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Privacy Policy', 'How the DevBay website handles the information you share with us.', '/privacy');
export default function PrivacyPage() {
  return <Page><PageHero title="Privacy Policy" lead="What this website collects, why, and how to reach us about it." />
    <section className="px-sec"><div className="px-in px-prose">
      <h2>Information you provide</h2><p>The contact form asks for your name, company, email address, the service you are interested in and your project details. Your phone number is optional. We use this information to review and answer your enquiry.</p>
      <h2>How your enquiry reaches us</h2><p>When you send the form, your details go to the service we use to receive enquiries. If they cannot be delivered, the website tells you so. You can also write to us directly by email.</p>
      <h2>Cookies and analytics</h2><p>This website does not use advertising or analytics trackers. If you switch between the light and dark theme, your choice is saved in your own browser and is not sent to us. Our hosting provider may keep technical request logs.</p>
      <h2>Links to other websites</h2><p>We link to other websites, such as LinkedIn. Their own privacy policies apply once you leave this website.</p>
      <h2>Questions and requests</h2><p>To ask about your information, or to have it corrected or deleted, write to <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
    </div></section></Page>;
}
