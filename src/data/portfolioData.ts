export interface ResultMetric {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  context: string;
  sparkPath: string;
}

export interface CaseStudy {
  id: string;
  category: string;
  channel: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  filename: string;
  metrics: { value: string; label: string }[];
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: 'marketing' | 'tech';
  title: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey: 'megaphone' | 'video' | 'trending' | 'code';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export const PORTRAIT_IMAGE = '/src/assets/images/aliza_portrait_1795793432415.jpg';

export const ROLES = [
  'Social Media Manager',
  'Digital Marketing Strategist',
  'Paid Ads & Analytics Specialist',
  'Front-End Web Developer',
];

export const RESULT_METRICS: ResultMetric[] = [
  {
    id: 'pinterest-impressions',
    value: 19.69,
    decimals: 2,
    suffix: 'K',
    label: 'Pinterest impressions',
    context: 'Up 212% in 30 days',
    sparkPath: 'M2 24 L26 20 L48 22 L72 12 L94 14 L118 3',
  },
  {
    id: 'pinterest-engagement',
    value: 514,
    decimals: 0,
    suffix: '',
    label: 'Pinterest engagement',
    context: 'Up 235% month-over-month',
    sparkPath: 'M2 25 L30 22 L54 17 L80 19 L102 8 L118 4',
  },
  {
    id: 'facebook-reach',
    value: 1.1,
    decimals: 1,
    suffix: 'K',
    label: 'Facebook reach',
    context: 'Organic reach in one week',
    sparkPath: 'M2 22 L24 18 L52 15 L78 11 L100 9 L118 5',
  },
  {
    id: 'weekly-output',
    value: 25,
    decimals: 0,
    suffix: '',
    label: 'Published pieces',
    context: 'Posts and stories in one week',
    sparkPath: 'M2 20 L28 16 L54 14 L82 10 L104 7 L118 6',
  },
  {
    id: 'ad-clicks',
    value: 82,
    decimals: 0,
    suffix: '',
    label: 'Link clicks',
    context: 'Single AED 98 Meta campaign',
    sparkPath: 'M2 25 L26 23 L52 16 L76 12 L98 7 L118 4',
  },
  {
    id: 'top-reel',
    value: 3.7,
    decimals: 1,
    suffix: 'K',
    label: 'Top reel views',
    context: 'Local search-driven video',
    sparkPath: 'M2 26 L32 23 L58 18 L82 9 L102 6 L118 2',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'paid-ad-washing-machine',
    category: 'Paid Campaign',
    channel: 'Meta Ads · Facebook & Instagram',
    title: 'Paid ad: washing machine repair',
    summary:
      'A 7-day Facebook and Instagram campaign built around a clear price hook (starting from AED 157), targeted to lookalike audiences modeled on existing engaged followers.',
    image: '/src/assets/images/case_paid_ad_1795793434851.jpg',
    imageAlt: 'Paid ad campaign visual for washing machine repair services',
    filename: 'meta-ads-manager.campaign',
    metrics: [
      { value: '6,391', label: 'Impressions' },
      { value: '82', label: 'Link clicks' },
      { value: '32', label: 'Profile visits' },
      { value: 'AED 97.97', label: 'Total spend' },
    ],
    highlights: [
      'Price-anchored ad copy designed to qualify high-intent repair leads in Dubai.',
      'Lookalike audience segmentation lowered cost-per-click under AED 1.20.',
    ],
  },
  {
    id: 'pinterest-growth',
    category: 'Organic SEO',
    channel: 'Pinterest · Search Discovery',
    title: 'Pinterest growth',
    summary:
      'Keyword-structured pins focused on Dubai home maintenance and kitchen appliance services. Impressions, engagement, and saves all more than doubled within 30 days.',
    image: '/src/assets/images/case_pinterest_growth_1795793433971.jpg',
    imageAlt: 'Curated architectural home and kitchen appliance editorial pins',
    filename: 'pinterest-seo.analytics',
    metrics: [
      { value: '19.69K', label: 'Impressions' },
      { value: '514', label: 'Engagements' },
      { value: '11', label: 'Saves' },
      { value: '1.62K', label: 'Top pin reach' },
    ],
    highlights: [
      'Intent-mapped pin titles and descriptions aligned with regional home-service search terms.',
      'Consistent board taxonomy lifted monthly impressions by +212%.',
    ],
  },
  {
    id: 'short-form-reels',
    category: 'Short-Form Video',
    channel: 'Instagram Reels & TikTok',
    title: 'Short-form video and reels',
    summary:
      'Branded vertical reels covering toaster repair, BBQ grill care, AC maintenance, and hair dryer diagnostics—focused on practical local problems homeowners actively search for.',
    image: '/src/assets/images/case_short_video_1795793433636.jpg',
    imageAlt: 'Studio gimbal production setup filming vertical short-form reels',
    filename: 'reels-production.studio',
    metrics: [
      { value: '3.7K', label: 'Top reel views' },
      { value: '1.5K', label: 'Secondary reel' },
      { value: '1.3K', label: 'Diagnostic clip' },
    ],
    highlights: [
      'Hook-first vertical framing crafted to retain attention in the opening 2 seconds.',
      'Topic selection driven by recurring customer service enquiries.',
    ],
  },
  {
    id: 'weekly-publishing',
    category: 'Content Operations',
    channel: 'Facebook & Instagram Calendar',
    title: 'Consistent weekly publishing',
    summary:
      'Structured multi-format publishing across Facebook and Instagram combining feed graphics, daily stories, and rapid DM follow-up that converts attention into direct enquiries.',
    image: '/src/assets/images/case_weekly_publishing_1795793434761.jpg',
    imageAlt: 'Digital strategist desk workspace for weekly content scheduling',
    filename: 'content-calendar.schedule',
    metrics: [
      { value: '25', label: 'Pieces in 1 week' },
      { value: '1.1K', label: 'Facebook reach' },
      { value: '515', label: 'Instagram reach' },
      { value: '3', label: 'New contacts' },
    ],
    highlights: [
      'Coordinated daily story cadence with evergreen educational carousels.',
      'Active comment and inbox management converting organic reach into booked leads.',
    ],
  },
];

export const QUICK_FACTS = [
  { label: 'Based in', value: 'Islamabad, Pakistan' },
  { label: 'Current role', value: 'Social Media Manager, FAJ Solutions' },
  {
    label: 'Platforms',
    value: 'Facebook · Instagram · TikTok · YouTube · LinkedIn · X · Pinterest',
  },
  { label: 'Languages', value: 'English · Urdu · Shina' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'platforms',
    category: 'marketing',
    title: 'Platforms',
    items: ['Facebook', 'Instagram', 'TikTok', 'YouTube', 'LinkedIn', 'X (Twitter)', 'Pinterest'],
  },
  {
    id: 'social-media',
    category: 'marketing',
    title: 'Social Media',
    items: [
      'Content planning',
      'Scheduling',
      'Reels & short video',
      'Community engagement',
      'Brand voice',
    ],
  },
  {
    id: 'digital-marketing',
    category: 'marketing',
    title: 'Digital Marketing',
    items: [
      'Campaign planning',
      'Paid ads',
      'Analytics',
      'Content strategy',
      'Copywriting',
      'SEO',
    ],
  },
  {
    id: 'web-development',
    category: 'tech',
    title: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Responsive design'],
  },
  {
    id: 'tools',
    category: 'tech',
    title: 'Tools & Systems',
    items: ['MS Word', 'Excel', 'PowerPoint', 'POS software', 'Analytics dashboards'],
  },
  {
    id: 'professional',
    category: 'tech',
    title: 'Collaboration',
    items: ['Client communication', 'Cross-functional teamwork', 'Delivery under pressure'],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'faj-solutions',
    period: '2025 – Present',
    role: 'Social Media Manager',
    company: 'FAJ Solutions',
    location: 'Gulberg Greens, Islamabad',
    bullets: [
      'Run brand presence across 6 platforms with one consistent, professional voice.',
      'Plan monthly content calendars and produce posts, reels, captions, and promotions that grow reach and engagement.',
      'Plan and launch paid and organic campaigns, using reach, engagement, and follower insights to refine each iteration.',
      'Manage comments and direct messages to keep the community active, responsive, and positive.',
      'Collaborate with the design team on graphics, short videos, and promotional creatives.',
      'Report campaign outcomes and growth updates directly to clients and stakeholders.',
    ],
  },
  {
    id: 'moboroid',
    period: '2023 – 2024',
    role: 'Junior Web Developer (Internship)',
    company: 'Moboroid IT Company',
    location: 'Mirpur, AJK',
    bullets: [
      'Built responsive websites with HTML, CSS, JavaScript, and modern front-end frameworks.',
      'Collaborated within an engineering team, followed technical specifications closely, and delivered on schedule.',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'smm',
    number: '01',
    title: 'Social Media Management',
    description:
      'End-to-end content planning, scheduling, and community replies across Facebook, Instagram, TikTok, and Pinterest.',
    iconKey: 'megaphone',
  },
  {
    id: 'campaign-content',
    number: '02',
    title: 'Campaign Content',
    description:
      'Thumb-stopping posts, short-form reels, and persuasive captions built directly around your offer and audience.',
    iconKey: 'video',
  },
  {
    id: 'paid-organic',
    number: '03',
    title: 'Paid & Organic Campaigns',
    description:
      'Structured campaign launches backed by audience segmentation and analytics so every cycle outperforms the last.',
    iconKey: 'trending',
  },
  {
    id: 'web-dev',
    number: '04',
    title: 'Responsive Business Websites',
    description:
      'Clean, fast front-end web experiences engineered to look sharp and convert seamlessly across phones and desktops.',
    iconKey: 'code',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'must-bs',
    degree: 'BS Computer System Engineering',
    institution: 'Mirpur University of Science & Technology (MUST)',
    period: 'Bachelor of Science',
  },
  {
    id: 'kiu-fsc',
    degree: 'FSc Pre-Engineering',
    institution: 'KIU Board, Gilgit',
    period: '2021',
  },
  {
    id: 'kiu-matric',
    degree: 'Matriculation',
    institution: 'KIU Board',
    period: '2018',
  },
];
