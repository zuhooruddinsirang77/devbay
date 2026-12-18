export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Our Ecosystem', href: '/ecosystem' },
  { label: 'Our Impact', href: '/#impact' },
  { label: 'Portfolio', href: '/work' },
  { label: 'Global Presence', href: '/#group' },
  { label: 'Careers', href: '/careers' },
];
export type HeroIcon = 'box' | 'layers' | 'bars' | 'chart' | 'gauge' | 'cpu' | 'code' | 'cloud';
export type HeroSlide = {
  /** Heading lines. A part with `accent` renders teal; a line with `light` renders in the thin weight. */
  title: { parts: { text: string; accent?: boolean }[]; light?: boolean }[];
  text: string;
  /** Heading size in comp pixels (default 76). Each comp sets its own headline scale. */
  titleSize?: number;
  /** Optional paragraph wrap width in comp pixels; without it the lines are balanced. */
  textWidth?: number;
  primary: { label: string; href: string; icon: 'arrow' | 'arrow-up-right' };
  secondary: { label: string; href: string };
  features: { icon: HeroIcon; line1: string; line2: string }[];
  image: string;
  /** Optional light-toned artwork (pale background) shown instead of `image` in the light theme. Without it the dark art is used. */
  lightImage?: string;
  alt: string;
};
export const heroNav = navigation;
/** The mobile menu has room for the two pages the desktop bar leaves to the hero buttons and the footer. */
export const mobileNavigation = [navigation[0], { label: 'About Us', href: '/about' }, { label: 'Services', href: '/services' }, ...navigation.slice(1)];
export const slides: HeroSlide[] = [
  {
    title: [{ parts: [{ text: 'Build & ' }, { text: 'Scale', accent: true }] }, { parts: [{ text: 'Digital Products' }] }],
    text: 'Technology that helps businesses grow, compete and create real impact.',
    primary: { label: 'Explore Our Services', href: '/services', icon: 'arrow-up-right' },
    secondary: { label: 'See How We Work', href: '/about' },
    features: [
      { icon: 'layers', line1: 'Product', line2: 'Development' },
      { icon: 'cloud', line1: 'Cloud &', line2: 'Modernization' },
      { icon: 'chart', line1: 'Business', line2: 'Growth' },
    ],
    image: '/images/hero/devbay-hero-1.webp',
    alt: 'A hand holding a stylus over a tablet that shows analytics dashboards and a glowing city of towers with a tree',
  },
  {
    title: [{ parts: [{ text: 'From Idea' }] }, { parts: [{ text: 'to Scale', accent: true }] }],
    text: 'User-centric products, from strategy and design to launch and beyond.',
    textWidth: 600,
    primary: { label: 'Explore Product Development', href: '/services/website-software', icon: 'arrow-up-right' },
    secondary: { label: 'See Our Work', href: '/work' },
    features: [
      { icon: 'box', line1: 'Product', line2: 'Strategy' },
      { icon: 'layers', line1: 'UX &', line2: 'Design' },
      { icon: 'code', line1: 'Engineering', line2: '& Launch' },
    ],
    image: '/images/hero/devbay-hero-2.webp',
    alt: 'Glass cards labelled Ideate, Launch, Build, Scale, Design and Enhance orbiting a glowing code cube on a platform',
  },
  {
    title: [{ parts: [{ text: 'Technology That' }] }, { parts: [{ text: 'Grows Business', accent: true }] }],
    text: 'One partner to build, enhance and scale your platforms.',
    primary: { label: 'Explore Our Services', href: '/services', icon: 'arrow' },
    secondary: { label: 'See Our Work', href: '/work' },
    features: [
      { icon: 'box', line1: 'Build', line2: 'Products' },
      { icon: 'layers', line1: 'Enhance', line2: 'Platforms' },
      { icon: 'bars', line1: 'Scale', line2: 'For Growth' },
    ],
    image: '/images/hero/devbay-hero-3.webp',
    alt: 'A glowing globe above a glass cube with a rising growth chart, surrounded by code, cloud, settings and layers icons',
  },
];
/** Figures from the DevBay Corporate Profile 2026. */
export const groupStats = [
  { value: 400, suffix: '+', label: 'IT Projects Globally', icon: 'globe' },
  { value: 100, suffix: '+', label: 'Satisfied Customers', icon: 'smile' },
  { value: 200, suffix: '+', label: 'Team Members', icon: 'users' },
  { value: 7, suffix: '+', label: 'Years of Excellence', icon: 'award' },
] as const;
export type CountryKey = 'pakistan' | 'uk' | 'qatar' | 'usa' | 'australia' | 'southafrica';
export type PresenceItem = { name: string; kind: string; tags: string; href: string; icon: 'code' | 'phone' | 'cpu'; image?: string };
const regionalServices: PresenceItem[] = [
  { name: 'Website & Software', kind: 'Built around your workflows', tags: 'Web • Platforms • APIs', href: '/services/website-software', icon: 'code' },
  { name: 'Mobile Application', kind: 'For iOS and Android', tags: 'iOS • Android • Flutter', href: '/services/mobile-application', icon: 'phone' },
  { name: 'AI Agents', kind: 'Automate everyday work', tags: 'Assistants • Automation', href: '/services/ai-agents', icon: 'cpu' },
];
/**
 * Countries shown on the homepage globe. Pakistan, UK and Qatar counts come from the supplied homepage design (confirm them before launch).
 * The United States, Australia and South Africa have no count yet, so their pins show only the name: add `count` when it is known.
 * Pakistan lists real projects. The Corporate Profile names no projects for the other countries, so those show services instead:
 * add real projects there (with an `image`) when they are approved.
 */
export const globalPresence: { key: CountryKey; name: string; count?: number; lat: number; lon: number; color: string; items: PresenceItem[]; link: { label: string; href: string } }[] = [
  { key: 'pakistan', name: 'Pakistan', count: 28, lat: 30, lon: 69.5, color: '47 227 138', link: { label: 'View All Projects', href: '/work' }, items: [
    { name: 'Friends Corporation', kind: 'Website & Mobile App', tags: 'Web • Mobile • Retail', href: '/work/friends-corporation', icon: 'code', image: '/images/work/friends-corporation.webp' },
    { name: 'Bakhabar Kissan', kind: 'Agri-Tech Platform', tags: 'Mobile • Advisory • Maps', href: '/work/bakhabar-kissan', icon: 'phone', image: '/images/work/bakhabar-kissan.webp' },
    { name: 'Jazz Mosafir', kind: 'Travel Platform', tags: 'Mobile • Booking • Travel', href: '/work/jazz-mosafir', icon: 'phone', image: '/images/work/jazz-mosafir.webp' },
  ] },
  { key: 'uk', name: 'United Kingdom', count: 18, lat: 53, lon: -1.8, color: '45 168 255', link: { label: 'View All Services', href: '/services' }, items: regionalServices },
  { key: 'qatar', name: 'Qatar', count: 12, lat: 25.3, lon: 51.2, color: '160 102 255', link: { label: 'View All Services', href: '/services' }, items: regionalServices },
  { key: 'usa', name: 'United States', lat: 39.5, lon: -98.5, color: '255 138 76', link: { label: 'View All Services', href: '/services' }, items: regionalServices },
  { key: 'australia', name: 'Australia', lat: -25.5, lon: 134, color: '236 90 160', link: { label: 'View All Services', href: '/services' }, items: regionalServices },
  { key: 'southafrica', name: 'South Africa', lat: -29, lon: 24.5, color: '242 205 60', link: { label: 'View All Services', href: '/services' }, items: regionalServices },
];
/** Client logos from the Corporate Profile; `w` / `h` are the file's pixel size. (One more logo there, a coloured "4", needs its client name before it can be added.) */
export const clientLogos = [
  { name: 'Muscat Hills Resort', src: '/images/clients/muscat-hills.webp', w: 310, h: 300 },
  { name: 'BELOBABA', src: '/images/clients/belobaba.webp', w: 520, h: 109 },
  { name: 'Friends Corporation', src: '/images/clients/friends.webp', w: 300, h: 300 },
  { name: 'dgpays', src: '/images/clients/dgpays.webp', w: 520, h: 134 },
  { name: 'Nuraxi', src: '/images/clients/nuraxi.webp', w: 520, h: 297 },
  { name: 'Jazz Mosafir', src: '/images/clients/mosafir.webp', w: 520, h: 167 },
  { name: 'Kidjo', src: '/images/clients/kidjo.webp', w: 496, h: 300 },
  { name: 'FitFlex', src: '/images/clients/fitflex.webp', w: 520, h: 126 },
  { name: 'Malik Developments', src: '/images/clients/malik-developments.webp', w: 506, h: 300 },
  { name: 'Farm To Home', src: '/images/clients/farm-to-home.webp', w: 520, h: 188 },
  { name: 'Bakhabar Kissan', src: '/images/clients/bkk.webp', w: 520, h: 251 },
  { name: 'Weatherwalay', src: '/images/clients/weatherwalay.webp', w: 520, h: 93 },
  { name: 'Noble International Group', src: '/images/clients/noble.webp', w: 299, h: 300 },
  { name: 'Dialboxx', src: '/images/clients/dialboxx.webp', w: 520, h: 180 },
] as const;
export type HomeTestimonial = { quote: string; name: string; role: string; company: string; image?: string; videoUrl?: string; duration?: string };
/**
 * Quotes, names and portraits come from the supplied homepage design, not the Corporate Profile:
 * confirm each one with the client. "Client Name" is placeholder text, kept for now at the owner's request: replace it before launch.
 * Add `videoUrl` (a .mp4/.webm path, or a YouTube / Vimeo link) to a story; until then its play button says "Video coming soon".
 */
export const homeTestimonials: HomeTestimonial[] = [
  { quote: 'DevBay didn’t just build our product — they became a true technology partner. The platform is faster, more reliable and has significantly improved our conversions.', name: 'Ahmed Khan', role: 'Co-founder & CEO', company: 'Muscat Hills', image: '/images/stories/ahmed-khan.webp', duration: '02:48' },
  { quote: 'Client quote goes here. Replace this text with the client’s own words about working with DevBay.', name: 'Client Name', role: 'Role', company: 'Company Name', image: '/images/stories/client-2.webp', duration: '01:56' },
  { quote: 'Working with DevBay Technologies has been a great experience. Their team understood our vision, delivered a high-quality solution, and provided continuous support throughout the journey.', name: 'Ahmed Al Balushi', role: 'Project Director', company: 'Muscat Hills', image: '/images/stories/ahmed-al-balushi.webp', duration: '02:12' },
];
/** The eight service pillars from the Corporate Profile. The profile gives the names; the descriptions were written for the site.
 *  Each has a picture at public/images/services/<slug>.webp. */
export const services = [
  { slug: 'website-software', title: 'Website & Software', short: 'Websites, platforms and custom software built around how you work.', description: 'We design and build websites, web platforms and business software around your workflows, your customers and the systems you already use.', capabilities: ['Websites and web platforms', 'Custom business software', 'API development and integration', 'Testing and ongoing support'] },
  { slug: 'mobile-application', title: 'Mobile Application', short: 'iOS and Android apps people find easy to use.', description: 'From first prototype to store release, we build mobile apps for iOS and Android that stay fast, clear and dependable as your audience grows.', capabilities: ['iOS and Android development', 'Cross-platform apps with Flutter', 'App interface design', 'Store release and updates'] },
  { slug: 'ai-agents', title: 'AI Agents', short: 'Assistants that take routine work off your team.', description: 'We build AI agents that answer questions, handle repetitive tasks and work with the tools your team already uses.', capabilities: ['Customer support assistants', 'Workflow automation', 'Integration with your business tools', 'Monitoring and improvement'] },
  { slug: 'blockchain-technology', title: 'Blockchain Technology', short: 'Secure, transparent systems for digital assets and records.', description: 'We design and develop blockchain solutions where shared, tamper-evident records make a real difference to your product or process.', capabilities: ['Solution design', 'Smart contract development', 'Digital asset platforms', 'Integration with existing systems'] },
  { slug: 'consultancy', title: 'Consultancy', short: 'Clear technical advice before you commit.', description: 'Make informed technology choices, from architecture and security to governance, risk, compliance and delivery planning.', capabilities: ['Technology strategy', 'Architecture reviews', 'Governance, risk and compliance', 'Delivery planning'] },
  { slug: 'growth-partnership', title: 'Growth & Partnership', short: 'A partner for reaching new markets.', description: 'We work alongside companies as a long-term growth partner, helping them extend the reach of their products in new and emerging markets.', capabilities: ['Market entry support', 'Strategic alliances', 'Product localization', 'Long-term partnership'] },
  { slug: 'resource-augmentation', title: 'Resource Augmentation', short: 'Skilled people who join your team.', description: 'Add experienced engineers, designers and project managers to your team, for a single project or the long term.', capabilities: ['Engineers and developers', 'UI / UX designers', 'Project managers', 'Dedicated teams'] },
  { slug: 'white-labeling', title: 'White Labeling', short: 'Ready-made products under your own brand.', description: 'Launch sooner with our white-label products, from delivery apps to ERP and CRM, adapted to your brand and your market.', capabilities: ['Twelve ready-made products', 'Your brand and domain', 'Feature customization', 'Launch and support'] },
] as const;
export const ecosystem = [
  { id: 'products', name: 'Digital products', tag: 'IDEAS INTO EXPERIENCES', text: 'Research, design and engineering come together to turn a shared ambition into a usable product.', capabilities: ['Product thinking', 'Experience design', 'Application engineering'], href: '/services/website-software' },
  { id: 'platforms', name: 'Connected platforms', tag: 'SYSTEMS WORKING TOGETHER', text: 'A shared technical foundation connects workflows, people and services across your business.', capabilities: ['Cloud architecture', 'API integration', 'Platform engineering'], href: '/services/ai-agents' },
  { id: 'growth', name: 'Business growth', tag: 'A WIDER HORIZON', text: 'Strategy and technology work together to support the next stage of your business.', capabilities: ['Growth roadmaps', 'Digital transformation', 'Technology consulting'], href: '/services/growth-partnership' },
];
/**
 * Official social profiles shown in the hero and footer. Paste each approved profile URL into `href`.
 * Until then, an entry with an empty `href` shows its icon only (not clickable), at the owner's request.
 * Entries with an empty `href` are not published (the brief forbids inventing profiles).
 * Supported ids: linkedin, facebook, instagram, x, youtube, github (add the glyph in SocialIcons.tsx for more).
 */
export type SocialLink = { id: 'linkedin' | 'facebook' | 'instagram' | 'x' | 'youtube' | 'github'; label: string; href: string };
export const socialLinks: SocialLink[] = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/devbaytechnologies/' },
  { id: 'facebook', label: 'Facebook', href: '' },
  { id: 'instagram', label: 'Instagram', href: '' },
  { id: 'x', label: 'X', href: '' },
  { id: 'youtube', label: 'YouTube', href: '' },
];
