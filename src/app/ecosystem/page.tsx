import EcosystemSection from '@/components/sections/EcosystemSection';
import { Page, PageCta } from '@/components/sections/Page';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('Our Ecosystem', 'Digital products, connected platforms and business growth, working together at DevBay.', '/ecosystem');
export default function EcosystemPage() { return <><div className="internal-offset" /><EcosystemSection /><Page><PageCta /></Page></>; }
