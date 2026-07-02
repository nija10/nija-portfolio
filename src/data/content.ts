/**
 * content.ts — single source of truth for ALL copy on the portfolio.
 *
 * Components import from here; no user-facing strings are hardcoded in
 * components. To update the site's text, edit only this file.
 *
 * NOTE: Lines tagged `// PLACEHOLDER:` hold draft copy that Nija should
 * review / personalise before the portfolio goes live.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface NavLink {
  label: string;
  href: string;
}

export interface StatChip {
  label: string;
}

export interface Project {
  id: string;
  /** 'A' = technical/security treatment, 'B' = design/UI treatment */
  variant: 'A' | 'B';
  title: string;
  /** Shown in the mono "scan" header for variant A. */
  scanName: string;
  description: string;
  tags: string[];
  /** Link target; '#' is a placeholder until real URLs exist. */
  href: string;
  /** Optional thumbnail path for variant B (drop image in /public).
   *  Also used as the video poster when `video` is present. */
  image?: string;
  /** Optional looping preview clip (variant B). Plays on hover (desktop) or
   *  when scrolled into view (touch). Provide MP4; add `videoWebm` too for
   *  smaller/wider support. Drop files in /public/illustrations. */
  video?: string;
  videoWebm?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  /** Controls pill text colour: cyan | rose | muted */
  tone: 'cyan' | 'rose' | 'muted';
  skills: string[];
}

export interface ContactLink {
  label: string;
  href: string;
  /** lucide-react icon name resolved in the Contact component. */
  icon: 'linkedin' | 'github' | 'mail';
  /** Visual style of the pill button. */
  style: 'magenta-fill' | 'magenta-ghost' | 'cyan-ghost';
}

/* ------------------------------------------------------------------ */
/* Meta / identity                                                     */
/* ------------------------------------------------------------------ */

export const meta = {
  name: 'NIJA KHARANGAR',
  monogram: 'NK',
  tagline: '< cybersecurity · design · frontend />',
  /** Alternating hero title states (glitch between them). */
  titleStates: [
    { text: 'Cybersecurity Student', tone: 'magenta' as const },
    { text: 'UI/UX Designer', tone: 'cyan' as const },
  ],
  email: 'nijakharangar@gmail.com',
  linkedin: 'https://linkedin.com/in/nijakharangar',
  github: 'https://github.com/nijakharangar', // PLACEHOLDER: confirm GitHub handle
  site: 'https://nijakharangar.site',
};

/* ------------------------------------------------------------------ */
/* Boot sequence                                                       */
/* ------------------------------------------------------------------ */

export const bootLines: string[] = [
  '> initialising portfolio_v2.0...',
  '> loading subject: KHARANGAR_N',
  '> scanning credentials... [████████████] 100%',
  '> clearance level: GRANTED',
  '> launching interface...',
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const navLinks: NavLink[] = [
  { label: 'about', href: '#about' },
  { label: 'experience', href: '#experience' },
  { label: 'projects', href: '#projects' },
  { label: 'skills', href: '#skills' },
  { label: 'contact', href: '#contact' },
];

/* ------------------------------------------------------------------ */
/* Hero CTAs                                                           */
/* ------------------------------------------------------------------ */

export const heroCtas = {
  primary: { label: 'view my work', href: '#projects' },
  secondary: { label: 'contact me', href: '#contact' },
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  label: '// about me',
  heading: 'Who I Am',
  // Portrait shown in the About scan-frame. Save the photo to this path.
  // Set to '' to fall back to the placeholder frame.
  image: '/illustrations/about.jpeg',
  imageAlt: 'Portrait of Nija Kharangar',
  // PLACEHOLDER: Nija to refine these two paragraphs.
  paragraphs: [
    "I'm a cybersecurity-focused technology professional pursuing a Master of Information Technology (Cybersecurity) at the University of Melbourne. My work centres on secure full-stack development, threat detection, and risk analysis — architecting platforms with RBAC, JWT-based authentication, and CSRF protection, and testing them against the OWASP Top 10.",
    "I'm also a UI/UX designer. I care about the details most people don't notice — typography, motion, hierarchy — and I bring that craft to everything I build, from Figma prototypes to shipped React interfaces. The overlap is the point: security you can actually use starts with good design.",
  ],
  stats: [
    { label: "Master's @ UniMelb" },
    { label: 'Hackathon Winner' },
    { label: 'Figma · React · Python' },
  ] satisfies StatChip[],
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects = {
  label: '// projects',
  heading: "What I've Built",
  items: [
    {
      id: 'hackathon-healthcare',
      variant: 'A',
      title: 'Contactless Healthcare Interface',
      scanName: 'MUJHACKX_WINNER',
      description:
        'International hackathon winner (3rd, MUJHACKX). A contactless navigation interface for clinical environments driven by hand-gesture and voice input, hitting 98.6% real-time detection accuracy.',
      tags: ['Python', 'Computer Vision', 'ML', 'Accessibility'],
      href: '#',
    },
    {
      id: 'ml-movie-engine',
      variant: 'A',
      title: 'ML Movie Recommendation Engine',
      scanName: 'RECO_ENGINE',
      description:
        'An end-to-end recommendation engine with measurable relevance scoring — SQL-backed storage feeding a Pandas pipeline into a responsive Tkinter interface.',
      tags: ['Python', 'Pandas', 'SQL', 'Machine Learning'],
      href: '#',
    },
    {
      id: 'shopping-app-ui',
      variant: 'B',
      title: 'Shopping App UI',
      scanName: 'SHOPPING_UI',
      description:
        'A minimalist mobile e-commerce interface designed in Figma — high-fidelity, interactive prototypes mapping the full purchase journey.',
      tags: ['Figma', 'Mobile', 'Prototyping', 'E-commerce'],
      href: 'https://www.figma.com/design/JhEDTIMD2rfss1wISgdN48/Shopping-App-Design?node-id=26578-3219',
      image: '/illustrations/Shopping_cart.png',
      // Drop the recorded slideshow clip(s) here to make this card animate.
      // The PNG above stays as the poster. Uncomment when the files exist:
      // video: '/illustrations/shopping.mp4',
      // videoWebm: '/illustrations/shopping.webm',
    },
    {
      id: 'airpods-max',
      variant: 'B',
      title: 'AirPods Max Landing',
      scanName: 'AIRPODS_MAX',
      description:
        'An animated product landing concept for AirPods Max — a colour-variant slideshow with bold layered typography and a clean, commerce-forward layout.',
      tags: ['Figma', 'Web Design', 'Motion', 'Landing Page'],
      href: '#', // PLACEHOLDER: add the Figma/Behance link when available.
      video: '/illustrations/airpods.mp4',
      // Optional: add a poster still + WebM for a crisper at-rest frame:
      // image: '/illustrations/airpods.png',
      // videoWebm: '/illustrations/airpods.webm',
    },
    {
      id: 'juice-brand',
      variant: 'B',
      title: 'Cold-Pressed Juice Brand',
      scanName: 'JUICE_BRAND',
      description:
        'An editorial beverage brand concept — colour-blocked flavour panels, immersive splash photography, and motion that carries the eye through each cold-pressed variety.',
      tags: ['Figma', 'Art Direction', 'Motion', 'Web Design'],
      href: 'https://www.figma.com/proto/IR0kxdNLX5uQNfkYtptm2u/Design-Gallery?node-id=117-151&page-id=90%3A11',
      image: '/illustrations/juice_img.png',
      video: '/illustrations/juices.mp4',
    },
    {
      id: 'tumbler-brand',
      variant: 'B',
      title: 'Insulated Tumbler Brand',
      scanName: 'TUMBLER_BRAND',
      description:
        'A product landing for a sustainable insulated tumbler — bold editorial typography, animated colourways, and proof points woven into a smooth, conversion-minded scroll.',
      tags: ['Figma', 'Web Design', 'Motion', 'Branding'],
      href: 'https://www.figma.com/proto/IR0kxdNLX5uQNfkYtptm2u/Design-Gallery?node-id=324-52&page-id=322%3A46',
      image: '/illustrations/stanley_img.png',
      video: '/illustrations/stanley.mp4',
    },
    {
      id: 'sky-react',
      variant: 'A',
      title: 'Sky-React Weather Dashboard',
      scanName: 'SKY_REACT',
      description:
        'A responsive React SPA consuming the OpenWeatherMap REST API, with a custom SVG icon system mapped to 40+ weather codes — zero third-party icon dependencies.',
      tags: ['React', 'TypeScript', 'REST API', 'SVG'],
      href: 'https://meteo-project10.netlify.app/',
    },
    {
      id: 'oil-trade',
      variant: 'A',
      title: 'Oil Trade Classification',
      scanName: 'OIL_TRADE_R',
      description:
        'An end-to-end data pipeline in R for large-scale edible-oil export datasets — ingestion, cleaning, clustering, and stakeholder-ready visualisation.',
      tags: ['R', 'Data Analysis', 'Clustering', 'RStudio'],
      href: '#',
    },
  ] satisfies Project[],
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  points: string[];
}

export const experience = {
  label: '// experience',
  heading: "Where I've Worked",
  items: [
    {
      role: 'Intern',
      org: 'Aithent Technologies, Gurgaon',
      period: 'Feb 2025 — Jun 2025',
      points: [
        "Led a team of 4 to deliver a full-stack platform, delegating by each member's strength to ship on a tight timeline",
        'Architected a full-stack platform with RBAC, JWT-based session management, and CSRF protection — tested against OWASP Top 10 vulnerabilities including injection, broken authentication, and access control flaws',
        'Implemented admin workflows with full CRUD and dynamic role assignment; responsive React (Vite + Tailwind) frontend integrated with backend authorisation logic',
      ],
    },
    {
      role: 'Trainee',
      org: 'SPIC, Chandigarh',
      period: 'Jun 2024 — Jul 2024',
      points: [
        'Composed an ML movie recommendation engine in Python — researched the approach from the ground up, validated it with mentors, and built in measurable relevance scoring to evaluate output',
        'Engineered the full data pipeline behind it — SQL-backed storage feeding Pandas processing into a responsive Tkinter interface',
      ],
    },
  ] satisfies ExperienceItem[],
};

/* ------------------------------------------------------------------ */
/* Achievements                                                        */
/* ------------------------------------------------------------------ */

export interface Achievement {
  /** lucide-react icon resolved in the Achievements component. */
  icon: 'trophy' | 'award';
  title: string;
  detail: string;
  /** Small mono tag shown on the card. */
  meta: string;
}

export const achievements = {
  label: '// achievements',
  heading: 'Recognition',
  items: [
    {
      icon: 'trophy',
      title: 'International Hackathon Winner',
      detail:
        'Won 3rd place at MUJHACKX by designing a contactless healthcare navigation interface controlled by gesture and voice, hitting 98.6% real-time detection accuracy.',
      meta: 'MUJHACKX · 3rd place',
    },
    {
      icon: 'award',
      title: "Dean's Award for Academic Excellence",
      detail:
        'Achieved the highest grade point in the cohort in the 7th semester at Manipal University Jaipur, recognising consistent academic performance.',
      meta: 'Manipal University Jaipur',
    },
  ] satisfies Achievement[],
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skills = {
  label: '// skills',
  heading: 'What I Work With',
  categories: [
    {
      id: 'security',
      title: 'Security',
      tone: 'cyan',
      skills: [
        'Python',
        'Linux',
        'Kali',
        'TryHackMe',
        'HackTheBox',
        'Wireshark',
        'Nmap',
        'OWASP',
        'Nessus',
        'Metasploit',
      ],
    },
    {
      id: 'design-frontend',
      title: 'Design & Frontend',
      tone: 'rose',
      skills: [
        'Figma',
        'React',
        'TypeScript',
        'HTML/CSS',
        'Tailwind',
        'Framer Motion',
        'UI/UX',
        'Prototyping',
      ],
    },
    {
      id: 'tools-other',
      title: 'Tools & Other',
      tone: 'muted',
      skills: [
        'Git',
        'VS Code',
        'Canva',
        'Pandas',
        'SQL',
        'Machine Learning',
        'Agile',
        'Spring Boot',
      ],
    },
  ] satisfies SkillCategory[],
};

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  label: '// contact',
  heading: "Let's Talk",
  // PLACEHOLDER: refine one-line intro.
  body: "Open to cybersecurity roles, internships, and collaborations. If you're building something that needs security and craft in equal measure, get in touch.",
  responseTime: 'response time: usually within 24h',
  links: [
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/nijakharangar',
      icon: 'linkedin',
      style: 'magenta-fill',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/nijakharangar', // PLACEHOLDER: confirm handle
      icon: 'github',
      style: 'magenta-ghost',
    },
    {
      label: 'Email',
      href: 'mailto:nijakharangar@gmail.com',
      icon: 'mail',
      style: 'cyan-ghost',
    },
  ] satisfies ContactLink[],
};

/* ------------------------------------------------------------------ */
/* Terminal                                                            */
/* ------------------------------------------------------------------ */

export const terminal = {
  prompt: 'nija@portfolio:~$',
  whoami: 'Cybersecurity student. UI/UX designer. Hackathon winner.',
  /** command name → one-line help description */
  help: [
    { cmd: 'help', desc: 'list all commands' },
    { cmd: 'whoami', desc: 'who is this?' },
    { cmd: 'about', desc: 'jump to the about section' },
    { cmd: 'experience', desc: 'jump to experience' },
    { cmd: 'projects', desc: 'jump to projects' },
    { cmd: 'skills', desc: 'jump to skills' },
    { cmd: 'achievements', desc: 'jump to achievements' },
    { cmd: 'contact', desc: 'jump to contact' },
    { cmd: 'clear', desc: 'clear the terminal' },
  ],
  /** command → { section anchor id, confirmation line } for nav commands */
  nav: {
    about: { target: 'about', confirm: 'navigating to // about me ...' },
    experience: {
      target: 'experience',
      confirm: 'navigating to // experience ...',
    },
    projects: { target: 'projects', confirm: 'navigating to // projects ...' },
    skills: { target: 'skills', confirm: 'navigating to // skills ...' },
    achievements: {
      target: 'achievements',
      confirm: 'navigating to // achievements ...',
    },
    contact: { target: 'contact', confirm: 'navigating to // contact ...' },
  } as Record<string, { target: string; confirm: string }>,
  greeting: "type 'help' to get started.",
};

export const footer = {
  text: `© ${new Date().getFullYear()} Nija Kharangar — built with React, Three.js & Framer Motion.`,
};
