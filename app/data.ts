// All site content lives here. Source of truth: the resume (Dec 2026).

export const site = {
  name: 'Kunal Garg',
  role: 'AI and backend engineer, Bengaluru',
  url: 'https://kunalgarg.live',
  // <title>: name first (people search the name), then the roles recruiters search.
  title: 'Kunal Garg | AI Engineer, LLM Agents and Backend | Bengaluru',
  // ~155 chars, shown as the Google snippet.
  description:
    'Kunal Garg is an AI and backend engineer in Bengaluru building production LLM agents with LangGraph, Python and FastAPI at OnFinance AI. Open to new roles.',
  image: '/kunal-garg.jpg',
  updated: '2026-12-06',
};

// Recruiter call to action, shown under the name and in Contact.
export const availability = {
  headline: 'Open to AI and backend engineering roles',
  detail: 'Bengaluru, remote, or relocation',
  emailSubject: 'Role for Kunal Garg',
};

// Used for <meta keywords>, JSON-LD knowsAbout and llms.txt.
export const keywords = [
  'Kunal Garg',
  'AI Engineer',
  'AI Engineer Bengaluru',
  'Backend Engineer',
  'LLM Engineer',
  'LLM agents',
  'Agentic AI',
  'LangGraph',
  'LangChain',
  'Langfuse',
  'LLM evals',
  'RAG',
  'MCP',
  'Python',
  'FastAPI',
  'TypeScript',
  'Next.js',
  'Voice AI',
  'OnFinance AI',
];

export const links = {
  resume: '/resume.pdf',
  github: 'https://github.com/ikunal-04',
  linkedin: 'https://www.linkedin.com/in/ikunal04/',
  x: 'https://x.com/kunalg_twt',
  email: 'kunalgarg054@gmail.com',
};

export const about = [
  'I build production LLM agents and the backend systems they run on. At OnFinance AI that means LangGraph agents that turn bank and NBFC policies into compliance controls, the eval suites that gate their releases, and the Python services underneath.',
  '389 merged PRs there since February. Before that: GitHub sync and multiplayer editing at Orchids (YC W25), and gasless phone-number payments at Buildorz. Open to relocation and remote work.',
];

export type Job = {
  company: string;
  href: string;
  logo: string;
  role: string;
  dates: string;
  location: string;
};

export const experience: Job[] = [
  {
    company: 'OnFinance AI',
    href: 'https://www.onfinance.ai/',
    logo: '/logos/onfinance.jpg',
    role: 'Full Stack Developer, AI agents and backend',
    dates: 'Feb 2026 to now',
    location: 'Bengaluru',
  },
  {
    company: 'Orchids (YC W25)',
    href: 'https://www.orchids.app/',
    logo: '/logos/orchids.png',
    role: 'Software Engineer, intern',
    dates: 'Aug 2025 to Oct 2025',
    location: 'Remote',
  },
  {
    company: 'Buildorz',
    href: 'https://buildorz.com/',
    logo: '/logos/buildorz.png',
    role: 'Full Stack Developer, intern',
    dates: 'Dec 2024 to Oct 2025',
    location: 'Remote',
  },
];

export type Project = {
  name: string;
  description: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: 'Euno',
    description:
      'Voice and text AI companion. Streaming Deepgram speech-to-text, Gemini and Deepgram TTS over WebSockets, with barge-in and mem0 memory that carries across sessions.',
    links: [
      { label: 'Website', href: 'https://euno-ai.vercel.app/' },
      { label: 'Code', href: 'https://github.com/ikunal-04/euno' },
    ],
  },
  {
    name: 'Innpae',
    description:
      'Turns a plain-English product idea into a working backend: API routes, a database schema and a downloadable project.',
    links: [
      { label: 'Website', href: 'https://innpae-ai.vercel.app/' },
      { label: 'Code', href: 'https://github.com/ikunal-04/innpae' },
    ],
  },
  {
    name: 'aoVest',
    description:
      'Token vesting with streamed transfers on AO, Arweave’s compute layer. Won a $3,000 bounty and $5,000 in follow-on funding at Arweave India Hacker House 2024.',
    links: [{ label: 'Code', href: 'https://github.com/ikunal-04/aovest' }],
  },
];

// Smaller things built for fun, shown as a compact list.
export const sideProjects: Project[] = [
  {
    name: 'Twin Unwrapped',
    description:
      'Finds your Spotify Wrapped 2026 Audio Twin. The card is read on your phone, and handles are revealed only when both twins opt in.',
    links: [
      { label: 'Website', href: 'https://twin-unwrapped.live/' },
      { label: 'Code', href: 'https://github.com/ikunal-04/listening-twin' },
    ],
  },
  {
    name: 'Meet Keyword Alert',
    description:
      'Chrome extension that pings Slack when someone says your name in a Google Meet call.',
    links: [
      { label: 'Code', href: 'https://github.com/ikunal-04/meet-keyword-alert' },
    ],
  },
  {
    name: 'OnchainAura',
    description: 'Turns a wallet’s onchain history on Base into an Aura score.',
    links: [
      { label: 'Website', href: 'https://www.onchainaura.fun/' },
      { label: 'Code', href: 'https://github.com/ikunal-04/aura' },
    ],
  },
  {
    name: 'NumPay',
    description:
      'Send USDC on Base to a phone number instead of a wallet address. Gasless.',
    links: [
      { label: 'Website', href: 'https://app.numpay.app/' },
      { label: 'Code', href: 'https://github.com/ikunal-04/numpay' },
    ],
  },
  {
    name: 'EaseMyExpo',
    description: 'Event website for an expo builder, with 50+ custom stall designs.',
    links: [{ label: 'Website', href: 'https://easemyexpo.com/' }],
  },
  {
    name: 'CryptoBasket',
    description: 'Landing page for a crypto portfolio tracker.',
    links: [
      {
        label: 'Website',
        href: 'https://basket-finance-landing-page.vercel.app/',
      },
    ],
  },
];

export const openSource = [
  {
    repo: 'Supabase',
    description: 'Fixed hybrid-search ranking (full-text + vector) in the docs',
    pr: '#22052',
    href: 'https://github.com/supabase/supabase/pull/22052',
  },
  {
    repo: 'Formbricks',
    description:
      'Password reset with email delivery, identity-provider checks and audit logs',
    pr: '#5219',
    href: 'https://github.com/formbricks/formbricks/pull/5219',
  },
];

export const stack = [
  {
    label: 'AI',
    items:
      'LangGraph, LangChain, MCP, Langfuse, LLM evals, RAG, AWS Bedrock, mem0',
  },
  {
    label: 'Backend',
    items: 'Python, FastAPI, Node.js, PostgreSQL, MongoDB, Redis, Trino',
  },
  {
    label: 'Infra',
    items: 'AWS, GCP Pub/Sub, Docker, Kubernetes, GitHub Actions',
  },
  { label: 'Frontend', items: 'TypeScript, React, Next.js' },
];

export const mailto = (subject?: string) =>
  `mailto:${links.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

export const education = {
  degree: 'B.Tech, Electronics and Communication',
  school: 'Maharaja Agrasen Institute of Technology',
  dates: 'Graduated Jul 2026',
  location: 'Delhi',
};
