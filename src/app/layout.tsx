import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, DM_Sans, JetBrains_Mono, Figtree } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/animation/SmoothScroll';
import RevealOnce from '@/components/ui/RevealOnce';
import { company } from '@/data/company';
import './globals.css';
import './typography.css';
import './premium.css';
import './theme.css';
import './motion.css';
import './buttons.css';
/** Runs before first paint so a saved light theme never flashes dark. Dark is the default; there is no system-preference detection. */
const themeScript = `try{var t=localStorage.getItem('devbay-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;
const display = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-display', display: 'swap' });
const text = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-text', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });
const hero = Figtree({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800', '900'], variable: '--font-hero', display: 'swap' });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || 'http://localhost:3001'),
  title: { default: 'DevBay Technologies — Building Digital Possibilities', template: '%s | DevBay Technologies' },
  description: 'DevBay builds websites, software, mobile apps and AI agents, with 400+ IT projects delivered globally and teams in Boston and Islamabad.',
  openGraph: { title: 'DevBay Technologies', description: 'Connected by innovation. United by purpose.', type: 'website', images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image' },
  robots: { index: !!siteUrl, follow: !!siteUrl },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#050f14', viewportFit: 'cover' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable} ${hero.variable}`} data-type="service" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body id="top"><a href="#main" className="skip-link">Skip to content</a><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /><SmoothScroll /><RevealOnce /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'DevBay Technologies', email: company.email, sameAs: [company.linkedin], address: company.offices.map(o => ({ '@type': 'PostalAddress', ...o.postal })), ...(siteUrl ? { url: siteUrl, logo: new URL('/brand/devbay-logo.png', siteUrl).href } : {}) }).replace(/</g, '\\u003c') }} /></body></html>;
}
