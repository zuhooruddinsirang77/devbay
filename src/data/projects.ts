/** Client work from the DevBay Corporate Profile 2026 (docs/). The first five appear in the homepage mosaic. */
export type Project = {
  slug: string;
  name: string;
  category: string;
  industry: string;
  summary: string;
  overview: string[];
  highlights?: { title: string; items: string[] }[];
  stats: { value: string; label: string }[];
  statsNote?: string;
  cover: string;
  coverAlt: string;
  logo: { src: string; w: number; h: number };
  color: string;
};

const cover = (slug: string) => `/images/work/${slug}.webp`;
const logo = (file: string, w: number, h: number) => ({ src: `/images/clients/${file}.webp`, w, h });

export const projects: Project[] = [
  {
    slug: 'friends-corporation', name: 'Friends Corporation', category: 'Website & Mobile App', industry: 'E-Commerce',
    summary: 'A website and mobile app bringing a 50-year retail legacy into the digital space.',
    overview: [
      'Friends Corporation has spent 50 years building a name in retail. Its website and mobile app bring that legacy into the digital space.',
      'The result is a seamless, mobile-optimized way to shop that bridges the gap between the company’s showrooms and its online customers.',
    ],
    highlights: [{ title: 'What the platform offers', items: [
      '500+ premium products available for nationwide delivery and local pickup',
      'Mobile-first design with intuitive category navigation and fast checkout',
      'Leading brands including Samsung, Haier and LG in one place',
      'Real-time WhatsApp assistance and expert consultations',
    ] }],
    stats: [{ value: '50+', label: 'Years of legacy' }, { value: '1000+', label: 'Products' }, { value: '150K+', label: 'Customers' }],
    cover: cover('friends-corporation'), coverAlt: 'Friends Corporation online store shown on a device', logo: logo('friends', 300, 300), color: '#8f2421',
  },
  {
    slug: 'sadapay', name: 'SadaPay', category: 'Digital Banking', industry: 'Financial Services',
    summary: 'Secure, user-centric digital banking with fast transactions and smart account management.',
    overview: [
      'SadaPay offers a secure, user-centric digital banking experience, with fast transactions and smart account management.',
      'The work focused on reducing risk, improving governance and strengthening compliance and resilience.',
    ],
    highlights: [
      { title: 'Risk reduction', items: ['Early detection of transformation risks', 'Reduced system failure incidents', 'Improved release success rate'] },
      { title: 'Governance enhancement', items: ['Improved executive-level risk visibility', 'Structured reporting dashboards', 'Audit-ready compliance documentation'] },
      { title: 'Compliance and resilience', items: ['Strengthened regulatory alignment', 'Improved operational resilience', 'Increased stakeholder confidence'] },
    ],
    stats: [],
    cover: cover('sadapay'), coverAlt: 'SadaPay mobile banking app shown on a phone', logo: logo('sadapay', 167, 201), color: '#0f6f6d',
  },
  {
    slug: 'bakhabar-kissan', name: 'Bakhabar Kissan', category: 'Agri-Tech Platform', industry: 'Agriculture',
    summary: 'Pakistan’s leading agri-tech platform, connecting a network of 11 million farmers.',
    overview: [
      'Bakhabar Kissan is Pakistan’s leading agri-tech platform, with a network of 11 million farmers. Its mission is to take farmers from “BeKhabar” to “BaKhabar”: from uninformed to empowered.',
      'Its advisory and fulfillment services raise productivity, encourage sustainable farming and support rural growth.',
    ],
    stats: [{ value: '11M', label: 'Farmer outreach' }, { value: '13.5M', label: 'Direct subscribers' }, { value: '2.2M', label: 'Profiled farmers' }],
    cover: cover('bakhabar-kissan'), coverAlt: 'Bakhabar Kissan farming app shown on a phone', logo: logo('bkk', 520, 251), color: '#3c6a25',
  },
  {
    slug: 'jazz-mosafir', name: 'Jazz Mosafir', category: 'Travel Platform', industry: 'Hospitality & Travel',
    summary: 'Travel advisories, customized tours, visa consultancy and bookings in one platform.',
    overview: [
      'Established in 2021, Jazz Mosafir brings the different parts of a trip together in one place.',
      'Travelers use it for travel advisories, customized tours and visa consultancy, as well as flight and hotel bookings.',
    ],
    stats: [{ value: '500K+', label: 'App downloads' }, { value: '7M+', label: 'Subscriber base' }],
    statsNote: 'Figures as of January 2024.',
    cover: cover('jazz-mosafir'), coverAlt: 'Jazz Mosafir travel app shown on a phone', logo: logo('mosafir', 520, 167), color: '#8d1318',
  },
  {
    slug: 'mr-daze', name: 'Mr Daze', category: 'Delivery Platform', industry: 'Logistics',
    summary: 'Fast, reliable delivery across Saudi Arabia and the UAE, by app and website.',
    overview: [
      'Mr Daze provides fast, reliable delivery across Saudi Arabia and the UAE.',
      'Customers use the app and website to place orders, arrange parcel pickups and follow every delivery with real-time tracking.',
    ],
    stats: [{ value: '1M+', label: 'Downloads' }, { value: '3M+', label: 'Deliveries' }, { value: '260K+', label: 'Active users' }],
    cover: cover('mr-daze'), coverAlt: 'Mr Daze delivery app shown on a phone', logo: logo('mr-daze', 520, 161), color: '#2b5f8a',
  },
  {
    slug: 'nuraxi', name: 'Nuraxi', category: 'Healthcare AI', industry: 'Health Care',
    summary: 'A San Francisco healthcare AI company, with DevBay as growth partner in the region.',
    overview: [
      'Nuraxi is a San Francisco company applying artificial intelligence to health and longevity.',
      'DevBay is its growth partner in Pakistan and some regions of the Middle East.',
    ],
    highlights: [{ title: 'About the platform', items: [
      'AI impacting 300M+ lives, with clinical-grade health forecasting',
      'A privacy-first engine that works without moving data',
      '25+ years of longevity research from Sardinia’s Blue Zone',
      'Production-ready in clinical workflows',
    ] }],
    stats: [{ value: '6+', label: 'Sovereign deployments live' }, { value: '5M+', label: 'Active users' }, { value: '50M+', label: 'Secured US datasets' }],
    cover: cover('nuraxi'), coverAlt: 'Nuraxi health platform shown on a device', logo: logo('nuraxi', 520, 297), color: '#7a6243',
  },
  {
    slug: 'soneri-digital-bank', name: 'Soneri Digital Bank', category: 'Digital Banking', industry: 'Financial Services',
    summary: 'Everyday banking, from accounts to transactions, available at any time.',
    overview: [
      'Soneri Digital Bank lets customers manage their accounts and make transactions at any time, from anywhere.',
      'A digital banking program of this size carries risk in several areas at once, and each needs its own attention.',
    ],
    highlights: [{ title: 'Key risk areas', items: ['Technology infrastructure', 'Regulatory compliance', 'System integrations', 'Cybersecurity', 'Operational continuity'] }],
    stats: [{ value: '1M+', label: 'Customers served' }, { value: '100M+', label: 'Annual banking' }, { value: '640+', label: 'Branches across Pakistan' }],
    cover: cover('soneri-digital-bank'), coverAlt: 'Soneri Digital Bank app shown on a phone', logo: logo('soneri', 300, 300), color: '#9a6a06',
  },
  {
    slug: 'belobaba', name: 'BELOBABA', category: 'Fintech & Digital Assets', industry: 'Financial Services',
    summary: 'A global fintech building a compliant, borderless financial ecosystem.',
    overview: [
      'BELOBABA is a global fintech building a compliant, borderless ecosystem. Its B2B2C platform brings together banking infrastructure, digital asset custody and payments.',
      'DevBay is its strategic partner for governance, risk and compliance.',
    ],
    highlights: [{ title: 'Every initiative stays', items: ['Controlled', 'Compliant', 'Risk-aware', 'Audit-ready'] }],
    stats: [{ value: '200K+', label: 'Users' }, { value: '5M+', label: 'Transactions' }, { value: '$10M', label: 'Token market cap' }],
    cover: cover('belobaba'), coverAlt: 'BELOBABA fintech platform shown on a device', logo: logo('belobaba', 520, 109), color: '#6b5b33',
  },
  {
    slug: 'dialboxx', name: 'Dialboxx', category: 'AI Store Builder', industry: 'E-Commerce',
    summary: 'An AI-driven e-commerce builder for launching a store without coding.',
    overview: [
      'Dialboxx is an AI-driven e-commerce builder that lets anyone create an online store without writing code.',
      'Automated product setup, smart design tools and mobile app support take a business from idea to open store.',
    ],
    stats: [{ value: '5K+', label: 'E-commerce stores' }, { value: '10M+', label: 'Deliveries' }, { value: '500K+', label: 'Active users' }],
    cover: cover('dialboxx'), coverAlt: 'Dialboxx store builder shown on a device', logo: logo('dialboxx', 520, 180), color: '#23508c',
  },
  {
    slug: 'farm-to-home', name: 'Farm To Home', category: 'Grocery Delivery', industry: 'Agriculture',
    summary: 'Farm-fresh fruit and vegetables delivered to homes, without middlemen.',
    overview: [
      'Established in 2018, Farm To Home delivers farm-fresh fruit and vegetables straight to people’s homes.',
      'With its own cold storage and warehousing, it connects growers and households without middlemen.',
    ],
    stats: [{ value: '167K+', label: 'App downloads' }, { value: '200K+', label: 'Orders delivered' }],
    cover: cover('farm-to-home'), coverAlt: 'Farm To Home grocery app shown on a phone', logo: logo('farm-to-home', 520, 188), color: '#a2501f',
  },
];

export const featuredProjects = projects.slice(0, 5);
export const getProject = (slug: string) => projects.find(p => p.slug === slug);
