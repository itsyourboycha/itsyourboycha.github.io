// All site content lives here. Swap texts, numbers and images without touching components.
// Images: `src` is a path relative to the site root (e.g. 'img/pic.jpg') or a URL. null renders a flat colour block.

export type Tone = 'green' | 'tea' | 'forest' | 'clay' | 'sand' | 'mint';
export interface MediaItem {
  src: string | null;
  tone: Tone;
  alt: string;
  video?: string | null;
}
export interface Link { label: string; href: string }
export interface SessionRow {
  date: string;
  name: string;
  temp: string;
  /** Optional bar, 0–1. */
  fill?: number;
  action?: string;
  href?: string;
  count?: number | string;
}
export interface SessionTab { id: string; label: string; rows: SessionRow[]; more?: Link }
export interface Person { name: string; quote: string; media: MediaItem }

// ---- Faceless Shorts: add a new episode at the END of this list (newest last). ----
export const shorts: { yt: string; tag: string; title: string }[] = [
  { yt: 'WiTj5THUR2s', tag: 'Ocean', title: 'Why octopuses have 3 hearts and blue blood' },
  { yt: '2kTXkWaqj2w', tag: 'Birds', title: 'Which bird can sound like a whole forest?' },
  { yt: 'p5qCm-IyBgg', tag: 'Insects', title: 'The beetle that steers by the Milky Way' },
];
const CHANNEL = 'https://www.youtube.com/@animalsfactkiddo';

export const site: {
  name: string; wordmark: [string, string]; place: string; status: string; cta: Link; nav: Link[];
} = {
  name: 'Charlito Rebuyas',
  wordmark: ['Charlito', 'Rebuyas'],
  place: 'Digital marketing assistant · Philippines',
  status: 'Open for work',
  cta: { label: 'Hire me', href: '#contact' },
  nav: [
    { label: 'Services', href: '#sessions' },
    { label: 'The Work', href: '#regulars' },
    { label: 'About', href: '#club' },
    { label: 'The Toolkit', href: '#fifty' },
    { label: 'Say hello', href: '#contact' },
  ],
};

export const hero: { lines: string[]; scribble: string; media: MediaItem; next: { label: string; when: string }; stat: { value: string; label: string } } = {
  lines: ['Get found', 'online'],
  scribble: 'with Charlito',
  media: { src: 'img/hero.jpg', video: null, tone: 'forest', alt: 'Portrait of Charlito Rebuyas' },
  next: { label: 'Now booking', when: 'SEO · Ads · GoHighLevel' },
  stat: { value: 'GMT+8', label: 'Remote · Philippines' },
};

export const manifesto: { text: string; pileTitle: string[]; photos: MediaItem[] } = {
  text:
    "I'm Charlito, a *digital marketing assistant* from the Philippines. I help businesses get *found* on Google, get *clicks* from ads that convert, and get *booked* through GoHighLevel automations, landing pages and design that look the part.",
  pileTitle: ['Every.', 'Single.', 'Client.'],
  photos: [
    { src: 'img/ads1.jpg', tone: 'tea', alt: 'Google Ads account overview' },
    { src: 'img/gd1.jpg', tone: 'forest', alt: 'Skincare product ad' },
    { src: 'img/web1.jpg', tone: 'clay', alt: 'GoHighLevel workflow' },
    { src: 'img/gd8.jpg', tone: 'green', alt: 'Pet brand social post' },
    { src: 'img/seo1.jpg', tone: 'sand', alt: 'SEO relevance score fix' },
    { src: 'img/gd9.jpg', tone: 'mint', alt: 'Fun run poster' },
  ],
};

export const mosaic: { lines: (string | MediaItem)[][]; caption: string } = {
  lines: [
    ['Ranked', { src: 'img/seo2.jpg', tone: 'tea', alt: 'SEO work' }, 'pages'],
    ['ads', { src: 'img/ads2.jpg', tone: 'clay', alt: 'Ad campaign dashboard' }, 'that', 'click'],
    ['and', 'booked', { src: 'img/web1.jpg', tone: 'forest', alt: 'GoHighLevel booking workflow' }],
    [{ src: 'img/gd4.jpg', tone: 'green', alt: 'Serum product ad' }, 'calls'],
  ],
  caption: 'From keyword research to the landing page, and from the first ad click to the booked call. Remote, from the Philippines, and open for new clients.',
};

const months = (a: string, b: string) => {
  const p = (s: string) => { const [m, y] = s.split(' '); return Number(y) * 12 + 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m) / 3; };
  return p(b) - p(a) + 1;
};
const jobs: [string, string, string, string, string, string][] = [
  // from, to, role, company, short tag, link
  ['Dec 2024', 'Sep 2026', 'Marketing Assistant · Connectt LLC', 'Connectt', 'GHL', ''],
  ['Sep 2025', 'Oct 2025', 'Social Media Manager · Oak City Arborist', 'Oak City', 'Social', ''],
  ['Aug 2024', 'Jan 2025', 'SEO Assistant · Brooks Internet Marketing', 'Brooks', 'SEO', 'https://brooksinternetmarketing.com/'],
  ['Aug 2024', 'Nov 2024', 'Graphic Designer · Ganaby Delivery', 'Ganaby', 'Design', 'https://ganabydelivery.com/'],
];
const longest = Math.max(...jobs.map(([a, b]) => months(a, b)));

export const sessions: { title: string; scribble: string; tabs: SessionTab[] } = {
  title: 'Services',
  scribble: "let's talk",
  tabs: [
    {
      id: 'services',
      label: 'Services',
      more: { label: 'Start a project', href: '#contact' },
      rows: [
        { date: '01', name: 'SEO and on-page', temp: 'Rank', action: 'Ask', href: '#contact' },
        { date: '02', name: 'Google and Meta Ads', temp: 'Clicks', action: 'Ask', href: '#contact' },
        { date: '03', name: 'GoHighLevel CRM and automations', temp: 'Leads', action: 'Ask', href: '#contact' },
        { date: '04', name: 'Websites and landing pages', temp: 'Pages', action: 'Ask', href: '#contact' },
        { date: '05', name: 'Social, design and video', temp: 'Brand', action: 'Ask', href: '#contact' },
      ],
    },
    {
      id: 'log',
      label: 'Experience',
      more: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/charlitorebuyas/' },
      // The bar shows how long each role ran.
      rows: jobs.map(([a, b, role, , tag, link]) => ({
        date: `${a.slice(0, 3)} ${a.slice(-2)}`,
        name: role,
        temp: tag,
        fill: months(a, b) / longest,
        action: link ? 'Visit' : undefined,
        href: link || undefined,
        count: link ? undefined : `${months(a, b)} mo`,
      })),
    },
    {
      id: 'shorts',
      label: 'Shorts',
      more: { label: 'Visit my channel', href: CHANNEL },
      rows: shorts.map((s, i) => ({ date: `Ep ${String(i + 1).padStart(2, '0')}`, name: s.title, temp: s.tag, action: 'Play', href: `https://www.youtube.com/shorts/${s.yt}` })).reverse().slice(0, 6),
    },
  ],
};

export const regulars: { title: string; scribble: string; intro: string; people: Person[] } = {
  title: 'The Work',
  scribble: 'made for clients',
  intro: 'Product ads, posters, social posts and menus, plus the ad dashboards, GoHighLevel builds and SEO fixes behind the campaigns. Drag through, click the centre card to enlarge it.',
  people: [
    { name: 'Beauché', quote: 'Skincare product ad', media: { src: 'img/gd1.jpg', tone: 'tea', alt: 'Beauché: Skincare product ad' } },
    { name: 'Serum set', quote: 'Product ad', media: { src: 'img/gd4.jpg', tone: 'green', alt: 'Serum set: Product ad' } },
    { name: 'Laikou', quote: 'Skincare promo', media: { src: 'img/gd5.jpg', tone: 'clay', alt: 'Laikou: Skincare promo' } },
    { name: 'Organic scrub soap', quote: 'Product promo', media: { src: 'img/gd2.jpg', tone: 'sand', alt: 'Organic scrub soap: Product promo' } },
    { name: 'Suppdog', quote: 'Social media post', media: { src: 'img/gd8.jpg', tone: 'mint', alt: 'Suppdog: Social media post' } },
    { name: 'Fun run', quote: 'Event poster', media: { src: 'img/gd9.jpg', tone: 'forest', alt: 'Fun run: Event poster' } },
    { name: 'Ganaby Delivery', quote: 'Hiring poster', media: { src: 'img/gd3.jpg', tone: 'tea', alt: 'Ganaby Delivery: Hiring poster' } },
    { name: 'Ganaby Delivery', quote: 'Hiring poster, print', media: { src: 'img/gd6.jpg', tone: 'green', alt: 'Ganaby Delivery: Hiring poster, print' } },
    { name: 'Ganaby Delivery', quote: 'Food menu', media: { src: 'img/gd7.jpg', tone: 'clay', alt: 'Ganaby Delivery: Food menu' } },
    { name: 'Google Ads', quote: 'Account overview with campaign performance', media: { src: 'img/ads1.jpg', tone: 'sand', alt: 'Google Ads: Account overview with campaign performance' } },
    { name: 'Ad campaigns', quote: 'Campaign management dashboard', media: { src: 'img/ads2.jpg', tone: 'mint', alt: 'Ad campaigns: Campaign management dashboard' } },
    { name: 'Ad reporting', quote: 'Campaign results and reporting', media: { src: 'img/ads3.jpg', tone: 'forest', alt: 'Ad reporting: Campaign results and reporting' } },
    { name: 'GoHighLevel', quote: 'Workflow that schedules meetings, tags contacts and branches on replies', media: { src: 'img/web1.jpg', tone: 'tea', alt: 'GoHighLevel: Workflow that schedules meetings, tags contacts and branches on replies' } },
    { name: 'GoHighLevel', quote: 'Sub-account creation', media: { src: 'img/ghl1.jpg', tone: 'green', alt: 'GoHighLevel: Sub-account creation' } },
    { name: 'GoHighLevel', quote: 'Sub-account settings', media: { src: 'img/ghl2.jpg', tone: 'clay', alt: 'GoHighLevel: Sub-account settings' } },
    { name: 'SEO', quote: 'Relevance fix: are personal injury settlements taxable', media: { src: 'img/seo1.jpg', tone: 'sand', alt: 'SEO: Relevance fix: are personal injury settlements taxable' } },
    { name: 'SEO', quote: 'Relevance fix: how Google is helping with diabetes', media: { src: 'img/seo2.jpg', tone: 'mint', alt: 'SEO: Relevance fix: how Google is helping with diabetes' } },
    { name: 'SEO', quote: 'Relevance fix: leaking fuel pressure regulator in a Volvo', media: { src: 'img/seo3.jpg', tone: 'forest', alt: 'SEO: Relevance fix: leaking fuel pressure regulator in a Volvo' } },
    { name: 'SEO', quote: 'Relevance fix: revoked license', media: { src: 'img/seo4.jpg', tone: 'tea', alt: 'SEO: Relevance fix: revoked license' } },
    { name: 'SEO', quote: 'Relevance fix: Juvederm Voluma', media: { src: 'img/seo5.jpg', tone: 'green', alt: 'SEO: Relevance fix: Juvederm Voluma' } },
    { name: 'SEO', quote: 'Relevance fix: repairing a lawn after tree removal', media: { src: 'img/seo6.jpg', tone: 'clay', alt: 'SEO: Relevance fix: repairing a lawn after tree removal' } },
    { name: 'Image SEO', quote: 'Alt text and metadata optimization', media: { src: 'img/img1.jpg', tone: 'sand', alt: 'Image SEO: Alt text and metadata optimization' } },
    { name: 'Image SEO', quote: 'Image optimization sample', media: { src: 'img/img2.jpg', tone: 'mint', alt: 'Image SEO: Image optimization sample' } },
    { name: 'Image SEO', quote: 'Image optimization sample', media: { src: 'img/img3.jpg', tone: 'forest', alt: 'Image SEO: Image optimization sample' } },
  ],
};

export const club: {
  headline: string[];
  aside: { media: MediaItem; text: string };
  lists: { label: string; items: Link[]; more?: string }[];
} = {
  headline: ['Marketing is', 'my happy place.'],
  aside: {
    media: { src: 'img/pic.jpg', tone: 'tea', alt: 'Charlito Rebuyas' },
    text: 'Bachelor of Science in Computer Engineering, Western Leyte College (2024). My thesis was Project MARS: Modern Agriculture Revolutionizing System. I bring attention to detail, creativity and a willingness to learn to every client.',
  },
  lists: [
    { label: 'I run', items: [{ label: 'SEO', href: '' }, { label: 'Google and Meta Ads', href: '' }, { label: 'GoHighLevel builds', href: '' }, { label: 'Landing pages', href: '' }, { label: 'Social and design', href: '' }] },
    {
      label: 'Sites I built',
      items: [
        { label: 'Dispensary315', href: 'https://dispensary315.com/home' },
        { label: 'Final Expense Coverage', href: 'https://myfinalexpensecoverageplan.com/home' },
      ],
    },
    {
      label: 'Worked alongside',
      items: [
        { label: 'Connectt LLC', href: '' },
        { label: 'Oak City Arborist', href: '' },
        { label: 'Brooks Internet Marketing', href: 'https://brooksinternetmarketing.com/' },
        { label: 'Ganaby Delivery', href: 'https://ganabydelivery.com/' },
      ],
    },
    {
      label: 'Kept sharp by',
      items: [
        { label: 'A Computer Engineering degree', href: '' },
        { label: 'A Virtual Assistant certificate', href: 'img/cert.jpg' },
        { label: `${shorts.length} Shorts and counting`, href: CHANNEL },
      ],
    },
  ],
};

export const fifty: { title: string; intro: string; names: string[]; photos: MediaItem[] } = {
  title: 'The Toolkit',
  intro: 'Thirty-two things I do for clients, and one spot left for you.',
  names: [
    'Keyword research', 'On-page SEO', 'Meta titles', 'Image optimization', 'Link building', 'Blog posts', 'Google Ads', 'Meta Ads',
    'Ad copy', 'Campaign reporting', 'GoHighLevel', 'CRM pipelines', 'Automation workflows', 'Sub-accounts', 'Landing pages', 'Website design',
    'Copywriting', 'Email marketing', 'Social media', 'Content planning', 'Facebook', 'Instagram', 'Graphic design', 'Logos and brand kits',
    'Posters and menus', 'Video editing', 'Shorts animation', 'Voiceover', 'Community replies', 'Data entry', 'Lead tracking', 'Virtual assistance',
    'You, next?',
  ],
  photos: [
    { src: 'img/ads3.jpg', tone: 'tea', alt: 'Ad campaign reporting' },
    { src: 'img/ghl1.jpg', tone: 'green', alt: 'GoHighLevel sub-account' },
    { src: 'img/gd6.jpg', tone: 'clay', alt: 'Hiring poster' },
    { src: 'img/img1.jpg', tone: 'mint', alt: 'Image optimization' },
    { src: 'img/seo3.jpg', tone: 'sand', alt: 'SEO relevance fix' },
  ],
};

export const contact: {
  quote: string[]; quoteBy: string; email: string; blocks: { label: string; lines: Link[] }[]; socials: Link[]; marquee: string; legal: string;
} = {
  quote: ['“Let’s get', 'you found', 'online.”'],
  quoteBy: 'Charlito Rebuyas, digital marketing assistant',
  email: 'charlitorebuyasseo@gmail.com',
  blocks: [
    { label: 'Reach me', lines: [{ label: 'WhatsApp +63 946 211 7886', href: 'https://wa.me/639462117886' }, { label: 'charlitorebuyasseo@gmail.com', href: 'mailto:charlitorebuyasseo@gmail.com' }] },
    { label: 'Working hours', lines: [{ label: 'Remote, from the Philippines', href: '' }, { label: 'GMT+8, Manila time', href: '' }, { label: 'Usually replies within a day', href: '' }] },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/charlitorebuyas/' },
    { label: 'OnlineJobs', href: 'https://www.onlinejobs.ph/jobseekers/info/3581116' },
    { label: 'Facebook', href: 'https://www.facebook.com/itsyourboychaa/' },
    { label: 'Instagram', href: 'https://www.instagram.com/itsyourboycha/' },
    { label: 'X', href: 'https://x.com/Itsyourboychaa' },
  ],
  marquee: 'SEO · Google Ads · Meta Ads · GoHighLevel · Design · Shorts · ',
  legal: '© 2026 Charlito Rebuyas',
};

export const form = {
  key: '65c8d7b0-fc52-4af1-9e8c-9fb7bc7bb347', // Web3Forms access key: messages go to the Gmail above
  types: ['SEO', 'Google or Meta Ads', 'GoHighLevel setup', 'Website or landing page', 'Social media and design', 'Video or Shorts', 'Something else'],
};
