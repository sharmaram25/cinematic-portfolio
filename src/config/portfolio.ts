/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONFIG — the only file you need to edit to make this site yours.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Every name, link, project, colour and line of copy on the site comes from
 *  this file. Change the values, save, and the dev server hot-reloads.
 *
 *  Text formatting (works in `about.lines` and `contact.heading`):
 *    *word*    → accent colour, serif italic
 *    **word**  → bold white
 *    ~word~    → secondary accent colour
 *
 *  Images go in `/public` and are referenced with a leading slash, e.g.
 *  "/me.webp" for `public/me.webp`.
 */

import type { PortfolioConfig } from "./types";

export const portfolio: PortfolioConfig = {
  /* ── Identity & SEO ─────────────────────────────────────────────────────── */
  site: {
    // Used in <title>, social cards and the footer.
    name: "Ram Sharma",
    title: "Ram Sharma | Software Engineer",
    description:
      "Cinematic portfolio of Ram Sharma, software engineer and full stack developer.",
    // Your deployed URL (no trailing slash). Used for social share cards.
    url: "https://cinematic-portfolio-template.netlify.app",
    // Optional: 1200×630 image in /public used for link previews.
    ogImage: "/preview.png",
    locale: "en",
  },

  /* ── Theme ──────────────────────────────────────────────────────────────── */
  theme: {
    // Primary accent (headlines, cursor, highlights).
    accent: "#FFD700",
    // Secondary accent (labels, small details).
    accentSecondary: "#FFA500",
    // Page background.
    background: "#050505",
  },

  /* ── Motion ─────────────────────────────────────────────────────────────── */
  motion: {
    // false: the full cinematic experience plays for everyone (default).
    // true:  visitors whose OS has "reduce motion" / "animation effects off"
    //        get a calm, static version (no smooth scroll, cursor or reveals).
    //        Recommended if accessibility is a priority for you.
    respectReducedMotion: false,
  },

  /* ── Navigation ─────────────────────────────────────────────────────────── */
  // `href` must match a section id: #about, #skills, #work, #experience, #contact
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  /* ── Hero ───────────────────────────────────────────────────────────────── */
  hero: {
    // The big two-line name. Keep each line short for the best look.
    firstName: "Ram",
    lastName: "Sharma",
    roles: ["Software Engineer", "& Full Stack Developer"],
    // Transparent cut-out PNG/WebP works best. Set to null to hide the image.
    image: "/ram.webp",
    imageAlt: "Portrait of Ram Sharma",
    // Tiny decorative label in the bottom-left corner (desktop). null hides it.
    tag: "SYS.ONLINE.V4",
  },

  /* ── About ──────────────────────────────────────────────────────────────── */
  about: {
    eyebrow: "Philosophy",
    // Each line reveals word-by-word as you scroll.
    lines: [
      "Code is not just syntax.",
      "It is the **architecture** of a curious mind.",
      "I craft systems that *breathe* efficiency,",
      "where every pixel has a purpose.",
    ],
    signature: "// Ram Sharma",
  },

  /* ── Skills ─────────────────────────────────────────────────────────────── */
  skills: {
    eyebrow: "System Loadout",
    heading: "Tech Arsenal",
    categories: [
      { title: "Languages", items: ["TypeScript", "Python", "Dart", "SQL", "Go"] },
      { title: "Frameworks", items: ["Next.js", "React Native", "Flutter", "Node.js", "Express"] },
      { title: "Infrastructure", items: ["Docker", "AWS Lambda", "PostgreSQL", "Redis", "Firebase"] },
      { title: "Visual", items: ["GSAP", "Three.js", "Tailwind CSS", "Figma", "Blender"] },
    ],
  },

  /* ── Projects ───────────────────────────────────────────────────────────── */
  projects: {
    eyebrow: "Selected Works",
    heading: "Things I've built",
    items: [
      {
        title: "Smart Agriculture AI",
        category: "AI / IoT",
        year: "2025",
        description: "Autonomous drone mapping & soil analysis system for Indian farmlands.",
        tags: ["Python", "TensorFlow", "Raspberry Pi"],
        // Optional screenshot in /public (16:9 works best). Falls back to `visual`.
        image: null,
        // Built-in illustration when there is no image: "ai" | "saas" | "mobile" | "data" | "code"
        visual: "ai",
        links: { live: null, source: "https://github.com" },
      },
      {
        title: "Student Productivity",
        category: "SaaS Platform",
        year: "2024",
        description: "Focus-enhancement ecosystem built to help students own their time.",
        tags: ["Next.js", "Supabase", "Stripe"],
        image: null,
        visual: "saas",
        links: { live: "https://example.com", source: "https://github.com" },
      },
      {
        title: "Demographic Data",
        category: "Data Visualization",
        year: "2023",
        description: "Real-time population analytics dashboard for policy makers.",
        tags: ["D3.js", "React", "PostgreSQL"],
        image: null,
        visual: "data",
        links: { live: null, source: "https://github.com" },
      },
      {
        title: "EdTech Scale",
        category: "Mobile & Cloud",
        year: "2024",
        description: "High-concurrency learning platform serving 1M+ daily active users.",
        tags: ["Flutter", "Go", "AWS"],
        image: null,
        visual: "mobile",
        links: { live: "https://example.com", source: null },
      },
    ],
  },

  /* ── Experience ─────────────────────────────────────────────────────────── */
  experience: {
    eyebrow: "Timeline",
    items: [
      {
        role: "Architecting Systems",
        company: "Senior Engineering",
        period: "2023 - Present",
        description: "Defining the digital infrastructure for enterprise-scale sovereignty.",
        skills: ["System Design", "Cloud Native", "Leadership"],
      },
      {
        role: "Forging Interfaces",
        company: "Lead Frontend",
        period: "2021 - 2023",
        description: "Crafting pixel-perfect narratives that bridge human intent and machine logic.",
        skills: ["React Ecosystem", "Performance", "Motion"],
      },
      {
        role: "Engineering Core",
        company: "Full Stack Dev",
        period: "2019 - 2021",
        description: "Building the engine rooms of data-heavy applications.",
        skills: ["Node.js", "Database Design", "API Security"],
      },
    ],
  },

  /* ── Contact ────────────────────────────────────────────────────────────── */
  contact: {
    eyebrow: "Contact",
    // Use \n for line breaks.
    heading: "Let's\n*create*\ntogether.",
    blurb: "Open for engineering roles and ambitious projects.",
    email: "hello@example.com",
    // Add, remove or reorder freely. Any URL works.
    socials: [
      { label: "LinkedIn", handle: "/in/yourname", href: "https://linkedin.com" },
      { label: "GitHub", handle: "@yourname", href: "https://github.com" },
      { label: "X / Twitter", handle: "@yourname", href: "https://x.com" },
    ],
  },

  /* ── Footer ─────────────────────────────────────────────────────────────── */
  footer: {
    // The current year is added automatically.
    note: "Designed & built with care.",
  },
};
