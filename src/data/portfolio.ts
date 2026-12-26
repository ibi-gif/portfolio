import type { SocialLink } from "@/types";

/**
 * Central profile configuration.
 * Verified information only — nothing here is invented.
 * Fill in `github` and `linkedin` below once available; until then
 * those icons/buttons stay hidden across the site rather than pointing
 * at a fake "#" link.
 */
export const profile = {
  name: "Ibrahim Javed Abbasi",
  firstName: "Ibrahim",
  positioning: "AI Student & Full-Stack Developer",
  tagline: "Python · React · RAG Systems · Automation · E-commerce",
  location: "Islamabad, Pakistan",
  email: "i99484217@gmail.com",
  valueProposition:
    "I build intelligent digital products where AI, development and real-world business meet.",
  valuePropositionShort:
    "Building intelligent digital experiences with AI, code and automation.",
  descriptors: [
    "AI Developer",
    "Full-Stack Developer",
    "RAG Developer",
    "Automation Builder",
    "AI Application Developer",
    "E-commerce Technologist",
  ],
  aboutStory: [
    "I'm a final-year BS Artificial Intelligence student who works across the full stack of building intelligent products — from the model and retrieval layer down to the interface someone actually clicks on.",
    "My background isn't purely academic. Alongside my degree, I've spent several years hands-on with e-commerce operations and digital marketing — running paid campaigns, building storefronts, and optimizing how real businesses acquire customers online.",
    "That combination means I don't just build technically sound systems — I build them with an understanding of the business problem underneath: who the user is, what they're trying to do, and what actually moves the needle.",
  ],
  /** One-paragraph version of the story above, shown in the About section. */
  aboutSummary:
    "I'm a final-year BS Artificial Intelligence student at SZABIST University, and alongside my degree I've spent several years hands-on with e-commerce and digital marketing at Astore.pk. I build RAG systems, LLM applications, automations and full-stack web apps with Python and React, and I bring an operator's understanding of the business to the same work.",
  differentiator:
    "I combine technical AI and full-stack development skills with several years of practical e-commerce and digital marketing experience — so I design and build products with both an engineer's precision and an operator's understanding of the business behind them.",
  resumeUrl: "/resume/Ibrahim-Javed-Abbasi-CV.pdf",
} as const;

/**
 * Entries with an empty `url` are filtered out at render time everywhere
 * this list is consumed — no placeholder "#" links are ever shown.
 */
export const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/ibi-gif", icon: "github" },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/ibrahim-abbasi-667134370/",
    icon: "linkedin",
  },
  { label: "Email", url: `mailto:${profile.email}`, icon: "email" },
];

export const phoneNumbers = [
  { label: "Call (Primary)", display: "+92 320 0504323", tel: "+923200504323" },
  { label: "Call (Secondary)", display: "+92 311 5754288", tel: "+923115754288" },
] as const;

export const whatsapp = {
  display: "+92 320 0504323",
  url: "https://wa.me/923200504323",
} as const;

export const seo = {
  title: "Ibrahim Javed Abbasi | AI & Full-Stack Developer",
  description:
    "Ibrahim Javed Abbasi is an AI student and full-stack developer in Islamabad, Pakistan, building RAG systems, LLM applications, automation workflows, and full-stack web products — backed by hands-on e-commerce and digital marketing experience.",
  siteUrl: "https://ibrahimjavedabbasi.com",
} as const;
