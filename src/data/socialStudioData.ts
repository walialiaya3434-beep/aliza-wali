export interface CalendarSlot {
  id: string;
  day: string;
  time: string;
  platform: string;
  format: string;
  topic: string;
  hook: string;
  objective: string;
  cta: string;
}

export interface AutomationStep {
  stepNumber: string;
  title: string;
  detail: string;
  tool: string;
}

export interface AutomationPipeline {
  id: string;
  name: string;
  trigger: string;
  outcome: string;
  timeSaved: string;
  steps: AutomationStep[];
}

export interface FormatPlaybook {
  id: string;
  format: string;
  platforms: string;
  cadence: string;
  headline: string;
  description: string;
  slides: {
    label: string;
    title: string;
    copy: string;
  }[];
}

export interface PlatformChannel {
  id: string;
  name: string;
  role: string;
  primaryFormat: string;
  cadence: string;
  kpiFocus: string;
}

export const WEEKLY_CALENDAR: CalendarSlot[] = [
  {
    id: 'mon',
    day: 'Mon',
    time: '11:00 AM',
    platform: 'Instagram · Facebook',
    format: 'Educational Carousel',
    topic: '5 Warning Signs Your Washing Machine Needs Service',
    hook: 'Stop ignoring this spin-cycle sound before the motor burns out.',
    objective: 'Saves & Organic Reach',
    cta: 'Save for later · Message for same-day inspection',
  },
  {
    id: 'tue',
    day: 'Tue',
    time: '02:30 PM',
    platform: 'Pinterest',
    format: 'SEO Idea Pin',
    topic: 'Modern Kitchen Appliance Care Checklist (Dubai)',
    hook: 'Keyword-structured vertical guide for homeowners searching maintenance tips.',
    objective: 'Search Impressions & Saves',
    cta: 'Tap link to book certified technician',
  },
  {
    id: 'wed',
    day: 'Wed',
    time: '06:00 PM',
    platform: 'Instagram Reels · TikTok',
    format: 'Short-Form Video (28s)',
    topic: 'Toaster & Small Appliance Fault Diagnosis',
    hook: 'Why your kitchen toaster trips the breaker—fixed in 30 seconds.',
    objective: 'Viral Discovery & Profile Visits',
    cta: 'WhatsApp 0310-0977004 or DM "REPAIR"',
  },
  {
    id: 'thu',
    day: 'Thu',
    time: '01:00 PM',
    platform: 'Meta Ads Manager',
    format: 'Direct-Response Paid Ad',
    topic: 'Washing Machine Repair Starting AED 157',
    hook: 'Transparent upfront pricing shown to lookalike local homeowners.',
    objective: 'Link Clicks & Direct Enquiries',
    cta: 'Book Now → Instant WhatsApp Handoff',
  },
  {
    id: 'fri',
    day: 'Fri',
    time: '05:00 PM',
    platform: 'Instagram Stories · FB',
    format: 'Interactive Poll & Q&A',
    topic: 'Weekend AC & Fridge Cooling Check-Up',
    hook: 'Is your AC cooling evenly in every room? Vote & get instant tips.',
    objective: 'Community Engagement & DM Leads',
    cta: 'Reply "AC" for priority weekend slot',
  },
  {
    id: 'sat',
    day: 'Sat',
    time: '04:00 PM',
    platform: 'YouTube Shorts · TikTok',
    format: 'Before / After Reel',
    topic: 'BBQ Grill Deep Clean & Ignition Restore',
    hook: 'Watch a rusted outdoor grill fire up like brand new.',
    objective: 'Watch-Time Retention',
    cta: 'Follow for weekly home tech fixes',
  },
  {
    id: 'sun',
    day: 'Sun',
    time: '07:30 PM',
    platform: 'LinkedIn · X',
    format: 'Weekly Analytics & Brand Note',
    topic: 'Service Guarantee & Technician Spotlight',
    hook: 'Trust-building proof highlighting real customer resolutions.',
    objective: 'Brand Authority & B2B Trust',
    cta: 'Connect for commercial maintenance contracts',
  },
];

export const AUTOMATION_PIPELINES: AutomationPipeline[] = [
  {
    id: 'dm-whatsapp-funnel',
    name: 'Comment & DM to WhatsApp Lead Capture',
    trigger: 'User comments "PRICE" or taps Meta Ad CTA',
    outcome: 'Instant qualification & WhatsApp handoff',
    timeSaved: '6 hrs / week',
    steps: [
      {
        stepNumber: '01',
        title: 'Keyword Trigger',
        detail: 'Detects high-intent comments ("price", "repair", "location") on Reels and Ads.',
        tool: 'Meta Inbox Rules',
      },
      {
        stepNumber: '02',
        title: 'Instant Auto-Reply',
        detail: 'Sends friendly public reply and opens automated DM with transparent AED 157 hook.',
        tool: 'Automated DM Flow',
      },
      {
        stepNumber: '03',
        title: 'Service Qualification',
        detail: 'Collects appliance type and neighborhood in 2 quick-tap replies.',
        tool: 'Interactive Quick Replies',
      },
      {
        stepNumber: '04',
        title: 'WhatsApp & Sheet Sync',
        detail: 'Routes hot lead straight to WhatsApp booking desk and logs campaign attribution.',
        tool: 'WhatsApp · Sheet Log',
      },
    ],
  },
  {
    id: 'content-repurpose',
    name: '1-to-5 Multi-Platform Content Engine',
    trigger: '1 raw technician shoot uploaded to shared folder',
    outcome: '5 native platform posts queued automatically',
    timeSaved: '9 hrs / week',
    steps: [
      {
        stepNumber: '01',
        title: 'Master Vertical Cut',
        detail: '9:16 edit with 2-second visual hook and burned-in high-contrast captions.',
        tool: 'Short-Form Video Pipeline',
      },
      {
        stepNumber: '02',
        title: 'SEO Metadata Tagging',
        detail: 'Generates platform-specific captions, hashtags, and Pinterest search keywords.',
        tool: 'Keyword Bank',
      },
      {
        stepNumber: '03',
        title: 'Smart Queue Scheduling',
        detail: 'Staggers Reels, TikTok, Shorts, and Pinterest Pins across peak engagement windows.',
        tool: 'Cross-Channel Scheduler',
      },
      {
        stepNumber: '04',
        title: '72-Hour Boost Check',
        detail: 'Flags top-performing organic clips (1.5K–3.7K+ views) for paid Meta amplification.',
        tool: 'Performance Rules',
      },
    ],
  },
  {
    id: 'roi-reporting',
    name: 'Weekly Campaign Analytics & Ad Guardrail',
    trigger: 'Every Sunday 8:00 PM automated data pull',
    outcome: 'Clean client scorecard & next-week ad budget shift',
    timeSaved: '4 hrs / week',
    steps: [
      {
        stepNumber: '01',
        title: 'Cross-Channel Pull',
        detail: 'Aggregates Meta impressions, link clicks, Pinterest saves, and Reel watch times.',
        tool: 'Analytics Dashboard',
      },
      {
        stepNumber: '02',
        title: 'Cost-Per-Click Audit',
        detail: 'Compares ad spend efficiency (e.g., AED 97.97 for 82 clicks) against benchmark.',
        tool: 'Meta Ads Audit',
      },
      {
        stepNumber: '03',
        title: 'Audience Refresh',
        detail: 'Rotates lookalike audiences and pauses creative showing frequency fatigue.',
        tool: 'Audience Rules',
      },
      {
        stepNumber: '04',
        title: 'Stakeholder Brief',
        detail: 'Delivers clear action items and next week’s calendar directly to client.',
        tool: 'Executive Report',
      },
    ],
  },
];

export const FORMAT_PLAYBOOKS: FormatPlaybook[] = [
  {
    id: 'reels',
    format: 'Short-Form Reels',
    platforms: 'Instagram · TikTok · YouTube Shorts',
    cadence: '3–4x Weekly',
    headline: 'Hook-first vertical storytelling built for local discovery',
    description:
      'Structured into a 3-part retention arc that lifted top reel reach to 3.7K organic views.',
    slides: [
      {
        label: '00–03s · The Hook',
        title: 'Visual Fault + Bold Question',
        copy: '"Hearing this clicking noise from your toaster or washer? Don’t throw it out yet."',
      },
      {
        label: '03–20s · Value & Proof',
        title: 'Fast Diagnostic Breakdown',
        copy: 'Show the real component check and quick maintenance step homeowners can verify safely.',
      },
      {
        label: '20–28s · Conversion CTA',
        title: 'Clear Action & Price Anchor',
        copy: '"Same-day Dubai technician visit starting AED 157. Tap WhatsApp in bio to book."',
      },
    ],
  },
  {
    id: 'meta-ads',
    format: 'Paid Meta Campaigns',
    platforms: 'Facebook Feed · Instagram Stories',
    cadence: 'Always-On + 7-Day Sprints',
    headline: 'High-intent direct-response creatives with transparent pricing',
    description:
      'Lookalike audience targeting paired with clear pricing hooks (82 link clicks from AED 97.97 spend).',
    slides: [
      {
        label: 'Primary Text',
        title: 'Urgent Pain Point Solved',
        copy: '"Washing machine leaking or not spinning? Certified technicians at your door today—repairs from AED 157."',
      },
      {
        label: 'Creative Visual',
        title: 'Clean Contrast & Offer Badge',
        copy: 'Crisp studio appliance visual paired with bold headline hierarchy and zero visual clutter.',
      },
      {
        label: 'Destination Flow',
        title: 'Zero-Friction Enquiry',
        copy: 'Direct link to WhatsApp or instant lead form pre-filled with appliance category.',
      },
    ],
  },
  {
    id: 'pinterest-seo',
    format: 'Pinterest Search Pins',
    platforms: 'Pinterest Boards & Idea Pins',
    cadence: '5–7x Weekly',
    headline: 'Evergreen search-indexed pins driving +212% impression growth',
    description:
      'Long-tail home care keywords and clean editorial layouts generating 19.69K monthly impressions.',
    slides: [
      {
        label: 'Pin Title & SEO',
        title: 'Search-Intent Phrasing',
        copy: '"Dubai Kitchen Appliance Maintenance Checklist · Extend Oven & Fridge Lifespan"',
      },
      {
        label: 'Visual Layout',
        title: '2:3 Vertical Editorial Card',
        copy: 'High-contrast headline on clean architectural photo with subtle brand signature.',
      },
      {
        label: 'Board Taxonomy',
        title: 'Topic-Clustered Indexing',
        copy: 'Pinned across Home Care, Kitchen Tips, and Smart Appliance Repair boards for compounding reach.',
      },
    ],
  },
  {
    id: 'community',
    format: 'Community & Stories',
    platforms: 'Instagram Stories · Facebook · LinkedIn',
    cadence: 'Daily Touchpoints',
    headline: 'Turning passive scrollers into active conversations',
    description:
      'Polls, FAQ stickers, and rapid DM response loops that turn weekly reach into new contacts.',
    slides: [
      {
        label: 'Morning Story',
        title: '1-Tap Engagement Poll',
        copy: '"When did you last service your AC filter? [This Month] / [Over 6 Months Ago]"',
      },
      {
        label: 'Midday Proof',
        title: 'Real Customer Resolution',
        copy: 'Behind-the-scenes repair snapshot reinforcing reliability and technician professionalism.',
      },
      {
        label: 'Inbox Follow-Up',
        title: 'Warm DM Conversion',
        copy: 'Personalised response within minutes guiding poll voters directly to booking.',
      },
    ],
  },
];

export const PLATFORM_CHANNELS: PlatformChannel[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    role: 'Brand discovery, Reels reach & DM conversion',
    primaryFormat: 'Reels · Carousels · Daily Stories',
    cadence: '5–7x / week',
    kpiFocus: 'Reel Views & DM Enquiries',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    role: 'Local community reach & Meta lead campaigns',
    primaryFormat: 'Paid Ads · Service Posts · Albums',
    cadence: '5x / week',
    kpiFocus: 'Link Clicks & Reach',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    role: 'Evergreen visual SEO & homeowner intent',
    primaryFormat: 'Vertical SEO Pins · Idea Pins',
    cadence: '5–7x / week',
    kpiFocus: 'Impressions (+212%) & Saves',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    role: 'Fast-paced diagnostics & organic discovery',
    primaryFormat: 'Short Vertical Tips (15–35s)',
    cadence: '3–4x / week',
    kpiFocus: 'Watch Completion & Shares',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    role: 'Searchable appliance guides & Shorts',
    primaryFormat: 'YouTube Shorts · How-To Clips',
    cadence: '2–3x / week',
    kpiFocus: 'Search Views & Subscribers',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    role: 'B2B credibility & commercial facility leads',
    primaryFormat: 'Case Studies · Brand Updates',
    cadence: '2x / week',
    kpiFocus: 'Profile Visits & B2B Leads',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    role: 'Real-time updates & quick service threads',
    primaryFormat: 'Tip Threads · Service Alerts',
    cadence: '3x / week',
    kpiFocus: 'Impressions & Replies',
  },
];
