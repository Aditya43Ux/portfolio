/**
 * Site-wide settings. Edit this file to change your links, availability
 * status or the public URL. Everything on the page reads from here.
 */
export const site = {
  name: "Aditya Choudhary",
  shortName: "Aditya",
  initials: "AC",
  role: "AI/ML Developer & Full-Stack Engineer",
  /** Longer title used in metadata and structured data. */
  title: "AI/ML Developer | Full-Stack Developer | Data Analytics Enthusiast",
  location: "Gujarat, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",

  /** Public URL of the deployed site, used for canonical links, sitemap and Open Graph. */
  url: "https://adityachoudhary.vercel.app",

  description:
    "Aditya Choudhary is a Computer Science Engineering student and AI/ML and full-stack developer in Gujarat, India, building intelligent applications, predictive systems and full-stack web products.",

  email: "adityaschoudhary2707@gmail.com",
  github: "https://github.com/Aditya43Ux",
  /**
   * Paste your LinkedIn profile URL here, e.g. "https://www.linkedin.com/in/your-handle/".
   * While it is empty, LinkedIn links are hidden everywhere on the site.
   */
  linkedin: "https://www.linkedin.com/in/aditya-choudhary-",

  availability: {
    /** Set to false to hide the availability badge. */
    open: true,
    label: "Open to opportunities",
  },
} as const;

export type SocialLink = { label: string; href: string };

/** GitHub, LinkedIn (if configured) — used in the hero, menu and contact section. */
export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: site.github },
  ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin }] : []),
];

export const navItems = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
