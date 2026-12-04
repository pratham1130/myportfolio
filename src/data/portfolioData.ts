export interface BrandIconSlot {
  id: string;
  name: string;
  category: string;
  slotCode: string;
}

export interface SkillTile {
  id: string;
  short: string;
  name: string;
  proficiency: string;
  logoUrl: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  year: string;
  category: 'UI/UX' | 'Game UI' | 'Graphics' | 'AI Video';
  image: string;
  videoUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
  externalSublabel?: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
}

export interface SocialLinkItem {
  name: string;
  handle: string;
  url: string;
}

export const DESIGNER_PROFILE = {
  name: 'Vyas Pratham',
  role: 'DESIGNER / AI VIDEO CREATOR',
  tagline: 'UI/UX Designer · Graphic Designer · AI Video Creator',
  year: '2026',
  location: 'Ahmedabad, India',
  email: 'vyaspratham07@gmail.com',
  phone: '+91 777 903 4841',
  availability: 'Mon–Fri · 10:00 AM – 7:00 PM IST',
  responseTime: 'Replies within 24 hours',
  mastheadPortrait: '/src/assets/images/masthead_ink_illustration_1796098727645.jpg',
  cutoutPortrait: '/src/assets/images/portrait_cutout_hero_1796098726379.jpg',
  resumeUrl: '/assets/aistudio/latest-resume_50d8d65b.pdf',
  bioParagraphs: [
    'I design easy-to-use websites and apps, create graphics for brands and social campaigns, and turn storyboards into short promotional videos using generative AI.',
  ],
};

// 6 Core Design & AI Principles (2x3 Grid) placed inside the designer bounding box
export const TEMPORARY_ICON_SLOTS: BrandIconSlot[] = [
  { id: 'slot-01', name: 'Alignment', category: 'Layout', slotCode: '' },
  { id: 'slot-02', name: 'User research', category: 'UX Research', slotCode: '' },
  { id: 'slot-03', name: 'Typography', category: 'Type Systems', slotCode: '' },
  { id: 'slot-04', name: 'Visual hierarchy', category: 'Composition', slotCode: '' },
  { id: 'slot-05', name: 'Storyboarding', category: 'AI Video', slotCode: '' },
  { id: 'slot-06', name: 'Prompting', category: 'Generative AI', slotCode: '' },
];

// 2x3 Skills Grid with official Google-sourced logos
export const SKILL_TILES: SkillTile[] = [
  {
    id: 'figma',
    short: 'Fg',
    name: 'Figma',
    proficiency: 'UI/UX & Prototyping',
    logoUrl: 'https://www.google.com/s2/favicons?domain=figma.com&sz=256',
    bgColor: '#000000',
    textColor: '#FFFFFF',
    borderColor: '#262626',
  },
  {
    id: 'canva',
    short: 'Cv',
    name: 'Canva',
    proficiency: 'Social & Campaign Layouts',
    logoUrl: 'https://www.google.com/s2/favicons?domain=canva.com&sz=256',
    bgColor: '#FFFFFF',
    textColor: '#111111',
    borderColor: 'rgba(17, 17, 17, 0.14)',
  },
  {
    id: 'claude',
    short: 'Cl',
    name: 'Claude',
    proficiency: 'Creative Direction & Copy',
    logoUrl: 'https://www.google.com/s2/favicons?domain=claude.ai&sz=256',
    bgColor: '#FFFFFF',
    textColor: '#111111',
    borderColor: 'rgba(17, 17, 17, 0.14)',
  },
  {
    id: 'chatgpt',
    short: 'Gp',
    name: 'ChatGPT',
    proficiency: 'Ideation & Prompting',
    logoUrl: 'https://www.google.com/s2/favicons?domain=chatgpt.com&sz=256',
    bgColor: '#FFFFFF',
    textColor: '#111111',
    borderColor: 'rgba(17, 17, 17, 0.14)',
  },
  {
    id: 'flow',
    short: 'Fl',
    name: 'Google Flow',
    proficiency: 'AI Filmmaking & Storyboards',
    logoUrl: 'https://www.gstatic.com/aitestkitchen/website/flow/favicon/flow_icon_512.png',
    bgColor: '#000000',
    textColor: '#FFFFFF',
    borderColor: '#262626',
  },
  {
    id: 'aistudio',
    short: 'As',
    name: 'Google AI Studio',
    proficiency: 'Generative AI Workflows',
    logoUrl: 'https://www.gstatic.com/images/branding/productlogos/ai_studio/v1/web-512dp/logo_ai_studio_color_1x_web_512dp.png',
    bgColor: '#FFFFFF',
    textColor: '#111111',
    borderColor: 'rgba(17, 17, 17, 0.14)',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Pursuing Integrated Master in Computer Application',
    institution: 'L.J. Institute of Computer Application',
    period: '2022 – 2027',
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    period: '12 May 2025 – 30 November 2026',
    role: 'UI/UX & Graphic Designer',
    company: 'Excelsior Technologies',
    summary: 'Designed intuitive websites and apps, created branded graphics, and produced AI-generated videos from storyboard to final edit.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'physiocare',
    title: 'PhysioCare — Web & Mobile Design',
    client: 'PhysioCare',
    year: '2026',
    category: 'UI/UX',
    image: '/assets/aistudio/image_edc11cbe.png',
    externalUrl: 'https://www.figma.com/design/ZsLjay0lvVORV5v8RfVchf/PhysioCare?node-id=0-1&t=CvLvnxyr5qZAUCRl-1',
    externalLabel: 'View Figma',
    summary: 'Designed a website and mobile app for finding physiotherapists, booking clinic, home, or virtual sessions, and managing appointments.',
    deliverables: ['Web Design', 'Mobile App UI', 'Booking Flow'],
    featured: true,
  },
  {
    id: 'quickpass-visa',
    title: 'QuickPass — Visa App Design',
    client: 'QuickPass',
    year: '2026',
    category: 'UI/UX',
    image: '/assets/aistudio/image_c5f24fd9.png',
    externalUrl: 'https://www.figma.com/design/C0W2z2fyKEcJp9ROegtTRB/QuickPass-Visa-App?node-id=0-1&t=EKFXYc65h7dSUCUj-1',
    externalLabel: 'View Figma',
    summary: 'Designed a mobile visa application experience for checking country eligibility, uploading documents, and tracking real-time e-Visa status.',
    deliverables: ['Mobile App UI', 'Visa Flow', 'Status Tracking'],
  },
  {
    id: 'zenpath-yoga',
    title: 'ZenPath — Yoga & Wellness App',
    client: 'ZenPath',
    year: '2026',
    category: 'UI/UX',
    image: '/assets/aistudio/image_f48d2478.png',
    externalUrl: 'https://www.figma.com/design/0RFNukgzygW3aSc5VU9cII/Zenpath-Yoga---Wellness?node-id=0-1&t=uTVR1UXS6RA1kGWf-1',
    externalLabel: 'View Figma',
    summary: 'Designed a calm mobile yoga and wellness experience with guided daily flows, breathwork timers, and mindful progress tracking.',
    deliverables: ['Mobile App UI', 'Wellness Flows', 'Breathwork UI'],
  },
  {
    id: 'game-ui-level-design',
    title: 'Game UI & Level Design',
    client: 'Color Swap · Tactix · Darkness Dungeon',
    year: '2025',
    category: 'Game UI',
    image: '/assets/aistudio/image_09fa0426.png',
    externalUrl: 'https://www.figma.com/design/3IQ3M8WBW5KS6f6h3C7iii/All-Games?node-id=0-1&t=vyac33KbbrU5uUy6-1',
    externalLabel: 'View Figma',
    summary: 'Designed game interfaces, sprites, and tile-based levels across multiple 2D projects, including Color Swap, Tactix, and Darkness Dungeon.',
    deliverables: ['Game UI', '2D Sprites', 'Tile-Based Levels'],
  },
  {
    id: 'growth-planet',
    title: 'Growth Planet — Social Graphics',
    client: 'Growth Planet',
    year: '2026',
    category: 'Graphics',
    image: '/assets/aistudio/image_d10968af.png',
    externalUrl: 'https://www.instagram.com/the.growth.planet/',
    externalLabel: 'Instagram',
    externalSublabel: '@the.growth.planet',
    summary: 'Created social media graphics for Growth Planet that promoted practical learning and career-focused courses through bold typography and a consistent visual style.',
    deliverables: ['Social Graphics', 'Campaign Typography', 'Visual Style'],
  },
  {
    id: 'ai-ugc-promo',
    title: 'AI UGC — Promotional Video',
    client: 'AI UGC Campaign',
    year: '2026',
    category: 'AI Video',
    image: '/assets/aistudio/UGC_video_for_GP_8c4d48a7.mp4',
    videoUrl: '/assets/aistudio/UGC_video_for_GP_8c4d48a7.mp4',
    summary: 'Created an AI-generated, UGC-style promotional video with a direct-to-camera hook, short captions, and pacing tailored to social media.',
    deliverables: ['Storyboarding', 'AI Video', 'Social Pacing'],
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { name: 'Instagram', handle: '@_prathamvyas', url: 'https://www.instagram.com/_prathamvyas/' },
  { name: 'YouTube', handle: '@foodiebanko3', url: 'https://www.youtube.com/@foodiebanko3' },
];
