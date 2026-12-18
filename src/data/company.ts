/** Company facts from the DevBay Corporate Profile 2026 (docs/). */
export const company = {
  email: 'info@devbay.ai',
  linkedin: 'https://www.linkedin.com/company/devbaytechnologies/',
  offices: [
    { city: 'Boston', country: 'United States', lines: ['867 Boylston Street, 5th Floor', 'Boston, MA 02116'], postal: { streetAddress: '867 Boylston Street, 5th Floor', addressLocality: 'Boston', addressRegion: 'MA', postalCode: '02116', addressCountry: 'US' } },
    { city: 'Islamabad', country: 'Pakistan', lines: ['Plot 250, Street 6, I-9/2', 'Islamabad'], postal: { streetAddress: 'Plot 250, Street 6, I-9/2', addressLocality: 'Islamabad', addressCountry: 'PK' } },
  ],
} as const;

export const story = {
  lead: 'We created DevBay with a mission to deliver solutions that automate, elevate and transform businesses.',
  text: 'Over the years, we’ve crafted solutions so seamless and dependable that our clients don’t just see us as developers; they choose us as their long-term technology partners.',
  values: ['Trust & Transparency', 'Quality Product', 'Secure & Fast', 'Customer-Centric'],
} as const;

export const companyStats = [
  { value: '400+', label: 'IT projects globally' },
  { value: '100+', label: 'Satisfied customers' },
  { value: '200+', label: 'Team members' },
  { value: '7+', label: 'Years of proven excellence' },
] as const;

export const differentiators = [
  { title: 'Our work for you doesn’t stop', text: 'We stay with you after we create your app or software.' },
  { title: 'Strategic and technical support', text: 'For clients looking for a long-term partner to help them achieve enterprise mobility.' },
  { title: 'Long-term partners', text: 'We provide ongoing support services, well beyond the first release.' },
  { title: 'Proven enterprise experience', text: 'Our work with large organizations gives us unique insight into complex code requirements.' },
] as const;

export const founderMessage = [
  'At DevBay, our culture is built on four core values, Trust, Care, Innovation and Pride, which guide everything we do. Our goal is simple: deliver on our clients’ mission objectives with excellence while upholding the highest ethical standards.',
  'With strong leadership, a dedicated team and an agile business model, DevBay is well positioned for long-term growth and aims to become a leading technology service provider across rapidly developing markets.',
] as const;

export type Person = { name: string; role: string; image: string; linkedin?: string };
const photo = (file: string) => `/images/team/${file}.webp`;
export const founders: Person[] = [
  { name: 'Azam Khan', role: 'Chief Executive Officer', image: photo('azam-khan'), linkedin: 'https://www.linkedin.com/in/azam-khan-395446144' },
  { name: 'Arham Hashmi', role: 'Managing Partner', image: photo('arham-hashmi'), linkedin: 'https://www.linkedin.com/in/arhamhashmi' },
];
export const team: Person[] = [
  { name: 'Furqan Mustafa', role: 'Head of Technology', image: photo('furqan-mustafa') },
  { name: 'Faraz Zaidi', role: 'Head of Marketing', image: photo('faraz-zaidi') },
  { name: 'Sophia Gardner', role: 'Head of Partnerships', image: photo('sophia-gardner') },
  { name: 'Obaid Khan', role: 'Project Manager', image: photo('obaid-khan') },
  { name: 'Mishaal Fatima', role: 'Operations Head', image: photo('mishaal-fatima') },
  { name: 'Samana Batool', role: 'UI / UX Head', image: photo('samana-batool') },
  { name: 'Hassan Soomro', role: 'Graphic Designer', image: photo('hassan-soomro') },
  { name: 'Jawad Khan', role: 'Head of Website Development', image: photo('jawad-khan') },
  { name: 'Saba Perveen', role: 'Task Manager', image: photo('saba-perveen') },
  { name: 'Muhammad Saqib', role: 'Mobile App Developer', image: photo('muhammad-saqib') },
];
export const advisors: Person[] = [
  { name: 'Ibrar Khan', role: 'Vice President, Jazz (previously known as Mobilink)', image: photo('ibrar-khan') },
  { name: 'Zayed Ahmed Al Tamimi', role: 'Managing Director, Noble International Group', image: photo('zayed-al-tamimi') },
];

const scene = (file: string) => `/images/industries/${file}.webp`;
export const industries = [
  { name: 'Artificial Intelligence', image: scene('artificial-intelligence') },
  { name: 'Financial Services', image: scene('financial-services') },
  { name: 'Agriculture', image: scene('agriculture') },
  { name: 'Health Care', image: scene('health-care') },
  { name: 'Real Estate', image: scene('real-estate') },
  { name: 'Hospitality & Travel', image: scene('hospitality-travel') },
  { name: 'Industry Automation', image: scene('industry-automation') },
  { name: 'E-Commerce', image: scene('e-commerce') },
];

export const whiteLabelProducts = [
  'Delivery App', 'Enterprise Resource Planning (ERP)', 'Customer Relationship Management (CRM)', 'Hospital Management System',
  'School Management System', 'Learning Management System', 'Property Management System', 'Restaurant Management System',
  'Hair Salon Management System', 'Agri-Tech Solution', 'Data Analytics Solution', 'Travel Tech',
] as const;

/** Named from the logos on the profile's tech-stack page; three marks there could not be identified and are left out. */
export const techStack = [
  { group: 'Frontend', items: ['HTML', 'JavaScript', 'React', 'jQuery', 'Flutter', '.NET'] },
  { group: 'Backend', items: ['Node.js', 'Python', 'Java', 'C#', 'Spring Boot', 'Laravel', 'Unity'] },
  { group: 'Database', items: ['NoSQL', 'MySQL', 'Oracle', 'MongoDB', 'Firebase'] },
  { group: 'DevOps & Tools', items: ['AWS', 'Azure', 'Kubernetes', 'Jenkins', 'PaaS', 'Shopify', 'WordPress', 'Unreal Engine', 'Blender', 'CodeRabbit', 'Claude'] },
  { group: 'AI Tools', items: ['GitHub Copilot', 'Cursor', 'Notion', 'Midjourney', 'Gemini'] },
] as const;
