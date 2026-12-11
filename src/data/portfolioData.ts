export type ProjectDiscipline = 'Systems' | 'Product' | 'Interactive' | 'Architecture';

export const CV_PDF_URL =
  '/assets/aistudio/Black_and_White_Standard_Professional_Resume__2__f4c05911.pdf';

export const PROFILE_INFO = {
  fullName: 'Syed Umer Hayat Kakakhel',
  shortName: 'Syed Umer Hayat',
  brand: 'SYED UMER HAYAT',
  availability: 'Available for new projects',
  heroHeadline: 'I handle the work. You focus on growth.',
  heroLead:
    'Scaling channels from zero to millions using proprietary AI algorithms, and managing Shopify stores with precision.',
  footerTagline: 'YouTube Automation & Shopify Expert. AI-powered growth solutions.',
  location: 'Nowshera, Pakistan (Remote)',
  phone: '+92 318 3616116',
  phoneHref: 'tel:+923183616116',
  whatsappHref: 'https://wa.me/923183616116',
  email: 'itsumer92@gmail.com',
  heroImageUrl: '/src/assets/images/hero_umer_workspace_1797011762743.jpg',
};

export interface MetricStat {
  value: string;
  label: string;
}

export const HERO_METRICS: MetricStat[] = [
  { value: '1.2M+', label: 'Subs Driven' },
  { value: '$120K', label: 'Monthly Revenue' },
  { value: '5+', label: 'Roles Held' },
];

export const ABOUT_INFO = {
  eyebrow: 'Umer Hayat',
  heading: 'About Me',
  paragraphs: [
    'I am a Professional Virtual Assistant with more than 7 years of experience. I work with business owners who want peace of mind.',
    'I help manage online stores. I handle daily tasks. I support customers. I solve problems before they grow.',
    'Shopify is my core skill. From store setup to daily management, I handle it all.',
  ],
  stats: [
    { value: '7+', label: 'Years Experience' },
    { value: '50+', label: 'Clients' },
    { value: '100%', label: 'Satisfaction' },
  ] as MetricStat[],
};

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  impact: string;
  highlights: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-lotia-sons',
    period: '2026',
    role: 'Computer Operator / Customer Support',
    organization: 'Lotia Sons Pvt. Ltd.',
    location: 'Pakistan',
    summary:
      'Managed end-to-end operations including customer support, order creation, MIS reporting, data entry, documentation in MS Word/Excel, and CorelDRAW design.',
    impact:
      'Streamlined daily order processing, customer responsiveness, and MIS reporting accuracy across commercial operations.',
    highlights: [
      'Managed end-to-end customer support tickets, order creation, and dispatch tracking.',
      'Prepared recurring MIS reports, operational logs, and documentation in MS Word and MS Excel.',
      'Produced clean visual assets and documentation layouts in CorelDRAW.',
    ],
  },
  {
    id: 'exp-ist',
    period: '2025',
    role: 'Computer Operator',
    organization: 'Institute of Space Technology (IST) – Finance Dept.',
    location: 'Islamabad, Pakistan',
    summary:
      'Managed financial data, maintained records, prepared reports in MS Excel, and supported daily office operations.',
    impact:
      'Maintained audit-ready financial spreadsheets and organized departmental records with zero-error discipline.',
    highlights: [
      'Managed institutional financial datasets and structured record archives.',
      'Compiled recurring financial summaries and analytical reports in MS Excel.',
      'Supported daily Finance Department office operations and administrative coordination.',
    ],
  },
  {
    id: 'exp-freelance-va',
    period: '2022 – 2023',
    role: 'Virtual Assistant',
    organization: 'Freelance',
    location: 'Remote',
    summary:
      'Email handling, scheduling, data entry, and social media support for remote clients.',
    impact:
      'Delivered dependable daily remote operations that freed founders to focus on revenue growth.',
    highlights: [
      'Managed client inboxes, executive scheduling, and organized documentation pipelines.',
      'Executed high-accuracy data entry and online store administrative tasks.',
      'Supported social media publishing, community replies, and content workflows.',
    ],
  },
  {
    id: 'exp-al-meezan',
    period: '2022',
    role: 'Computer Science Teacher / Admin',
    organization: 'Al Meezan School',
    location: 'Nowshera, Pakistan',
    summary:
      'Taught basic computer skills and managed student records.',
    impact:
      'Built practical digital literacy among students while keeping school academic records structured and accurate.',
    highlights: [
      'Taught foundational computer skills, office tools, and safe digital habits.',
      'Maintained student enrollment, attendance, and examination record spreadsheets.',
      'Assisted school administration with daily documentation and IT support.',
    ],
  },
  {
    id: 'exp-brand-marketing',
    period: '2018 – 2021',
    role: 'Brand Ambassador / Marketing Rep',
    organization: 'Ufone · Dosti Agency · Lays & Kakakhel Agencies',
    location: 'Pakistan',
    summary:
      'Customer engagement, brand promotion, campaign support, and consumer feedback.',
    impact:
      'Strengthened brand visibility across regional campaigns and captured actionable consumer insights.',
    highlights: [
      'Drove face-to-face customer engagement and brand awareness activations.',
      'Supported multi-agency marketing campaigns and retail promotions.',
      'Collected structured consumer feedback to inform local campaign adjustments.',
    ],
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  { id: 'cert-fullstack', title: 'Full Stack Web Development', issuer: 'Logic Gigs' },
  { id: 'cert-va', title: 'Virtual Assistant', issuer: 'DigiSkills.pk' },
  { id: 'cert-dl', title: 'Digital Literacy', issuer: 'DigiSkills.pk' },
  { id: 'cert-dm', title: 'Digital Marketing', issuer: 'DigiSkills.pk' },
  { id: 'cert-gd', title: 'Graphic Designing', issuer: 'DigiSkills.pk' },
  { id: 'cert-wp', title: 'WordPress Development', issuer: 'DigiSkills.pk' },
  { id: 'cert-seo', title: 'SEO', issuer: 'DigiSkills.pk' },
  { id: 'cert-comm', title: 'Communication Skills', issuer: 'DigiSkills.pk' },
  { id: 'cert-writing', title: 'Content & Creative Writing', issuer: 'DigiSkills.pk' },
  { id: 'cert-eng', title: 'Professional English', issuer: 'Udemy' },
];

export type SkillCategory = 'All' | 'Ecommerce & Ops' | 'YouTube & Growth' | 'AI & Creative';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  iconKey:
    | 'code'
    | 'trending'
    | 'support'
    | 'chat'
    | 'shipping'
    | 'ai'
    | 'design'
    | 'data'
    | 'time'
    | 'ads'
    | 'reels';
  summary: string;
}

export const SKILL_ITEMS: SkillItem[] = [
  {
    id: 'skill-shopify',
    name: 'Shopify Development',
    category: 'Ecommerce & Ops',
    iconKey: 'code',
    summary:
      'End-to-end Shopify storefront setup, theme customization, collection structure, and conversion-focused product pages.',
  },
  {
    id: 'skill-youtube-seo',
    name: 'YouTube SEO',
    category: 'YouTube & Growth',
    iconKey: 'trending',
    summary:
      'Keyword research, click-worthy metadata optimization, retention-driven packaging, and organic channel scaling.',
  },
  {
    id: 'skill-va',
    name: 'Virtual Assistance',
    category: 'Ecommerce & Ops',
    iconKey: 'support',
    summary:
      'Reliable daily store administration, calendar coordination, reporting, and proactive back-office management.',
  },
  {
    id: 'skill-customer-support',
    name: 'Customer Support',
    category: 'Ecommerce & Ops',
    iconKey: 'chat',
    summary:
      'Fast, empathetic email and live-chat support resolving order inquiries, refunds, and escalations before they grow.',
  },
  {
    id: 'skill-order-fulfillment',
    name: 'Order Fulfillment',
    category: 'Ecommerce & Ops',
    iconKey: 'shipping',
    summary:
      'Accurate order creation, supplier coordination, tracking number updates, and exception resolution across storefronts.',
  },
  {
    id: 'skill-ai-tools',
    name: 'AI Tools (ChatGPT, Gemini)',
    category: 'AI & Creative',
    iconKey: 'ai',
    summary:
      'AI-powered scriptwriting, niche research, product copy generation, and repeatable workflow automation.',
  },
  {
    id: 'skill-graphic-design',
    name: 'Graphic Design',
    category: 'AI & Creative',
    iconKey: 'design',
    summary:
      'High-CTR YouTube thumbnails, storefront banners, ad creatives, and CorelDRAW visual brand collateral.',
  },
  {
    id: 'skill-ms-office',
    name: 'MS Office & Data',
    category: 'Ecommerce & Ops',
    iconKey: 'data',
    summary:
      'Structured MS Excel MIS dashboards, financial records, product CSV bulk uploads, and clean MS Word documentation.',
  },
  {
    id: 'skill-time-management',
    name: 'Time Management',
    category: 'Ecommerce & Ops',
    iconKey: 'time',
    summary:
      'Disciplined daily operating cadences delivering consistent remote execution across multiple time zones.',
  },
  {
    id: 'skill-facebook-ads',
    name: 'Facebook Ads',
    category: 'YouTube & Growth',
    iconKey: 'ads',
    summary:
      'Full-funnel Meta campaign setup, audience testing, creative iteration, and ROAS optimization for businesses.',
  },
  {
    id: 'skill-reels-monetization',
    name: 'Reels Monetization',
    category: 'YouTube & Growth',
    iconKey: 'reels',
    summary:
      'Short-form content systems engineered for Facebook Play Bonus, Ads on Reels, and Stars eligibility milestones.',
  },
];

export interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  handle: string;
  inFooter?: boolean;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Itsumer92',
    handle: '@Itsumer92',
    inFooter: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/umer-hayat-70812a210',
    handle: 'Umer Hayat',
    inFooter: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/umer.kakakhel.9',
    handle: 'umer.kakakhel.9',
    inFooter: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@HOADramaStories1',
    handle: '@HOADramaStories1',
    inFooter: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/syed.umer92/',
    handle: '@syed.umer92',
    inFooter: true,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@syed.umer92',
    handle: '@syed.umer92',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/umer_kakakhel',
    handle: '@umer_kakakhel',
    inFooter: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/923183616116',
    handle: '+92 318 3616116',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:itsumer92@gmail.com',
    handle: 'itsumer92@gmail.com',
  },
];

export interface YouTubeChannelItem {
  id: string;
  name: string;
  handle: string;
  description: string;
  ctaLabel: string;
  href?: string;
  imageUrl?: string;
  cropBleed?: boolean;
  comingSoon?: boolean;
}

export const YOUTUBE_CHANNELS: YouTubeChannelItem[] = [
  {
    id: 'yt-hoa',
    name: 'HOA Drama Stories',
    handle: '@HOADramaStories1',
    description: 'Drama stories channel with engaging content.',
    ctaLabel: 'Visit Channel',
    href: 'https://www.youtube.com/@HOADramaStories1',
    imageUrl: '/src/assets/images/channel_hoa_drama_1797011769599.jpg',
  },
  {
    id: 'yt-aik',
    name: 'AIK KAHANI UNIVERSE',
    handle: '@AIKKAHANIUNIVERSE',
    description: 'Storytelling universe with AI-powered content.',
    ctaLabel: 'Visit Channel',
    href: 'https://www.youtube.com/@AIKKAHANIUNIVERSE',
    imageUrl: '/src/assets/images/channel_aik_kahani_1797011769113.jpg',
    cropBleed: true,
  },
  {
    id: 'yt-coming-soon',
    name: 'Coming Soon',
    handle: '@NewChannel',
    description: 'New YouTube channel in development.',
    ctaLabel: 'Stay Tuned',
    comingSoon: true,
  },
];

export interface MonetizationStrategy {
  id: string;
  title: string;
  summary: string;
  requirement: string;
  iconKey: 'instream' | 'reels' | 'affiliate' | 'agency';
}

export const MONETIZATION_STRATEGIES: MonetizationStrategy[] = [
  {
    id: 'mon-instream',
    title: 'In-Stream Ads',
    summary: 'Earn from ads in videos',
    requirement: 'Requires: 5k followers & 60k watch minutes',
    iconKey: 'instream',
  },
  {
    id: 'mon-reels',
    title: 'Reels Monetization',
    summary: 'Play Bonus & Ads on Reels',
    requirement: 'Stars: 500 followers in 30 days',
    iconKey: 'reels',
  },
  {
    id: 'mon-affiliate',
    title: 'Affiliate Marketing',
    summary: 'Promote Daraz, Amazon products',
    requirement: 'Earn commission without investment',
    iconKey: 'affiliate',
  },
  {
    id: 'mon-fb-agency',
    title: 'Facebook Ads Agency',
    summary: 'Run ads for businesses',
    requirement: 'Monthly retainer model',
    iconKey: 'agency',
  },
];

export interface ShopifyServicePillar {
  id: string;
  title: string;
  iconKey: 'store' | 'va' | 'ecommerce' | 'ai';
  items: string[];
}

export const SHOPIFY_VA_PILLARS: ShopifyServicePillar[] = [
  {
    id: 'shopify-setup',
    title: 'Store Setup',
    iconKey: 'store',
    items: [
      'Complete Shopify store setup',
      'Theme customization',
      'Product upload with details',
    ],
  },
  {
    id: 'shopify-va',
    title: 'Virtual Assistance',
    iconKey: 'va',
    items: [
      'Daily admin tasks',
      'Data entry & management',
      'Email & chat support',
    ],
  },
  {
    id: 'shopify-ecommerce',
    title: 'Ecommerce Support',
    iconKey: 'ecommerce',
    items: [
      'Amazon & Etsy VA',
      'Product listing support',
      'Payment tools handling',
    ],
  },
  {
    id: 'shopify-ai',
    title: 'AI Tools Support',
    iconKey: 'ai',
    items: [
      'ChatGPT for content',
      'Gemini for research',
      'Workflow automation',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-projects',
    question: 'What kind of projects do you take on?',
    answer:
      'YouTube automation, Shopify VA services, small business websites, WordPress builds, portfolio sites, and office/data support work.',
  },
  {
    id: 'faq-remote',
    question: 'Do you work remotely?',
    answer:
      'Yes. I am based in Nowshera, Pakistan and work remotely with business owners, ecommerce brands, and content creators worldwide with dependable daily updates via WhatsApp and email.',
  },
  {
    id: 'faq-start',
    question: 'How do we start a project?',
    answer:
      'Fill out the Discovery Audit form below with your goals and channel or store URL, or send a direct message on WhatsApp. We align on scope, milestones, and deliverables before kicking off.',
  },
  {
    id: 'faq-proof',
    question: 'Can I see proof of work first?',
    answer:
      'Absolutely. You can review my active YouTube channels (@HOADramaStories1 and @AIKKAHANIUNIVERSE) above, check my 10 verified certifications from Logic Gigs, DigiSkills.pk, and Udemy, or request Shopify store and reporting samples during our consultation.',
  },
];

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: string;
  discipline: ProjectDiscipline;
  role: string;
  timeline: string;
  outcomeMetric: string;
  summary: string;
  challenge: string;
  architecture: string;
  deliverables: string[];
  stack: string[];
  imageUrl?: string;
  featured: boolean;
  liveUrl?: string;
  isCustom?: boolean;
}

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  channelOrStoreUrl?: string;
  scope: string;
  budget: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'Reviewed' | 'Scheduled';
}

export interface ThemeToken {
  slug: string;
  name: string;
  hex: string;
  role: string;
}

export const SYEDCORE_THEME_TOKENS: ThemeToken[] = [
  { slug: 'void', name: 'Midnight Void', hex: '#11071F', role: 'Primary Canvas Background' },
  { slug: 'plum', name: 'Deep Plum', hex: '#1A0B2E', role: 'Navigation Bar & Elevated Chrome' },
  { slug: 'indigo-card', name: 'Indigo Card', hex: '#251043', role: 'Card Surface & Subtle Gradient' },
  { slug: 'violet-edge', name: 'Violet Edge', hex: '#693B93', role: 'Card Borders & Button Outlines' },
  { slug: 'violet-glow', name: 'Ambient Glow', hex: '#763CAC', role: 'Focal Radial Lighting Blooms' },
  { slug: 'lavender', name: 'Bright Lavender', hex: '#A362FF', role: 'Interactive Focus & Highlights' },
  { slug: 'mist', name: 'Lavender Mist', hex: '#D9D2E9', role: 'Primary Body Copy' },
  { slug: 'white', name: 'Pure White', hex: '#FFFFFF', role: 'Display Headings & Focal Titles' },
];

export const INITIAL_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-yt-automation',
    slug: 'youtube-automation-growth-engine',
    title: 'YouTube Automation & AI Storytelling Network',
    client: 'HOA Drama Stories & AIK KAHANI UNIVERSE',
    year: '2026',
    discipline: 'Interactive',
    role: 'Founder & YouTube Automation Strategist',
    timeline: 'Ongoing',
    outcomeMetric: '1.2M+ subscribers driven across owned & client channels',
    summary:
      'Proprietary AI-assisted scripting, thumbnail packaging, and YouTube SEO system powering high-retention drama and storytelling channels from zero to scale.',
    challenge:
      'Consistent publishing across multiple faceless storytelling channels requires reliable scripting, retention pacing, and SEO metadata without sacrificing narrative quality.',
    architecture:
      'Combined ChatGPT and Gemini research pipelines with structured YouTube SEO templates, thumbnail A/B testing, and disciplined upload calendars.',
    deliverables: [
      'AI Scripting & Research Workflow',
      'YouTube SEO & Packaging Playbook',
      'Thumbnail Design System',
      'Channel Analytics & Retention Audits',
    ],
    stack: ['YouTube SEO', 'ChatGPT', 'Gemini', 'Graphic Design', 'Monetization'],
    imageUrl: '/src/assets/images/channel_hoa_drama_1797011769599.jpg',
    featured: true,
    liveUrl: 'https://www.youtube.com/@HOADramaStories1',
  },
  {
    id: 'proj-shopify-va',
    slug: 'shopify-store-operations-va',
    title: 'Shopify Storefront Setup & Daily Operations',
    client: '50+ Ecommerce Store Owners',
    year: '2026',
    discipline: 'Product',
    role: 'Shopify Virtual Assistant & Ecommerce Specialist',
    timeline: '7+ Years Experience',
    outcomeMetric: '$120K monthly store revenue supported with 100% client satisfaction',
    summary:
      'Complete Shopify store launch, theme customization, detailed product uploads, order fulfillment coordination, and empathetic email/chat customer support.',
    challenge:
      'Growing Shopify merchants quickly get buried under daily order tracking, catalog updates, and customer tickets, slowing down marketing and expansion.',
    architecture:
      'Standardized daily VA checklists covering order fulfillment, customer support SLAs, product listing optimization, and automated AI-assisted content updates.',
    deliverables: [
      'Shopify Store & Theme Setup',
      'Product Catalog & Listing Management',
      'Order Fulfillment & Tracking Ops',
      'Customer Email & Chat Support',
    ],
    stack: ['Shopify', 'Order Fulfillment', 'Customer Support', 'MS Excel', 'AI Tools'],
    imageUrl: '/src/assets/images/hero_umer_workspace_1797011762743.jpg',
    featured: true,
  },
  {
    id: 'proj-lotia-mis',
    slug: 'lotia-sons-mis-operations',
    title: 'Lotia Sons Operations & MIS Suite',
    client: 'Lotia Sons Pvt. Ltd.',
    year: '2026',
    discipline: 'Systems',
    role: 'Computer Operator / Customer Support',
    timeline: '2026',
    outcomeMetric: 'Unified order creation, delivery tracking & daily MIS reporting',
    summary:
      'End-to-end operational workflow integrating customer support tracking, order creation, MS Excel MIS reporting templates, and CorelDRAW visual collateral.',
    challenge:
      'High daily order volume and customer support requests required structured record keeping and consistent MIS reporting to keep dispatch and management aligned.',
    architecture:
      'Standardized order-entry spreadsheets, structured summary sheets in MS Excel, clean MS Word documentation, and CorelDRAW design assets.',
    deliverables: [
      'Order & Delivery Tracking Sheets',
      'Daily MIS Reporting Templates',
      'Customer Support Documentation',
      'CorelDRAW Brand Assets',
    ],
    stack: ['MS Excel', 'MIS Reporting', 'MS Word', 'CorelDRAW', 'Data Ops'],
    imageUrl: '/src/assets/images/case_telemetry_cluster_1797006580650.jpg',
    featured: false,
  },
  {
    id: 'proj-fb-monetization',
    slug: 'facebook-ads-social-monetization',
    title: 'Facebook Ads & Social Monetization Playbook',
    client: 'Ecommerce & Creator Retainers',
    year: '2025',
    discipline: 'Architecture',
    role: 'Facebook Ads & Monetization Strategist',
    timeline: 'Ongoing Retainers',
    outcomeMetric: 'In-Stream Ads, Reels Monetization & high-converting Meta campaigns',
    summary:
      'Multi-stream social monetization covering Facebook In-Stream Ads, Reels Play Bonus, Daraz/Amazon affiliate pipelines, and full-funnel Facebook Ads management.',
    challenge:
      'Businesses and creators struggle to turn audience attention into predictable monthly revenue across changing platform eligibility thresholds.',
    architecture:
      'Structured eligibility roadmaps (5k followers & 60k watch minutes for In-Stream Ads, 500 followers in 30 days for Stars) paired with conversion-focused Meta ad campaigns.',
    deliverables: [
      'Facebook Ads Setup & Optimization',
      'In-Stream & Reels Monetization Audit',
      'Daraz & Amazon Affiliate Funnels',
      'Monthly Performance Reporting',
    ],
    stack: ['Facebook Ads', 'Reels Monetization', 'Affiliate Marketing', 'Analytics'],
    imageUrl: '/src/assets/images/channel_aik_kahani_1797011769113.jpg',
    featured: false,
  },
];

export const INITIAL_INQUIRIES: InquiryRecord[] = [
  {
    id: 'inq-seed-1',
    name: 'Tariq Mahmood',
    email: 'tariq@frontierstore.pk',
    channelOrStoreUrl: 'https://frontierstore.myshopify.com',
    scope: 'Shopify Virtual Assistant',
    budget: 'Monthly Retainer',
    message:
      'Looking for full daily Shopify VA management including product uploads, order fulfillment tracking, and customer support.',
    submittedAt: '2026-12-08',
    status: 'Reviewed',
  },
];
