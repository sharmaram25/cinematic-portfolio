# Cinematic Developer Portfolio ⚡

A high-performance, immersive portfolio template for developers, built for the community by **Ram Sharma**.

Scrambling hero typography, a precision cursor, a horizontal project reel and a timeline line that draws itself as you scroll. It's all driven by **one config file**, so you can make it yours in minutes without touching a component.

![Portfolio preview](public/preview.png)

> **Live demo:** [cinematic-portfolio-template.netlify.app](https://cinematic-portfolio-template.netlify.app/)

---

## ✨ Features

- **One-file customization.** Name, photo, colors, projects, experience and links all live in [`src/config/portfolio.ts`](src/config/portfolio.ts).
- **Scales to your content.** One project or twenty, one job or ten: the horizontal reel and the timeline curve resize themselves.
- **Decrypting hero name.** Letters cycle through glyphs and land one after another, with no layout jitter and zero React re-renders.
- **Precision cursor.** A diamond and trailing ring that stretches with velocity and locks onto links. Add `data-cursor="View"` to any element to show a label. Mouse/trackpad only; touch devices keep native behavior.
- **Journey timeline.** A curved line draws itself as you scroll, and each milestone lights up and slides in as you reach it.
- **Horizontal project reel.** A pinned, scroll-driven gallery on desktop and a clean vertical stack on mobile.
- **Smooth everything.** Lenis momentum scrolling driven by GSAP's ticker, so pinned sections never jitter.
- **Responsive navbar.** Hides on scroll down, returns on scroll up or when the mouse nears the top, and opens a full-screen menu on mobile.
- **Built for performance.** Transform/opacity-only animations, radial-gradient glows instead of costly blur filters, and a fully static export.
- **SEO ready.** Title, description, Open Graph and Twitter cards are generated from the config.
- **Accessible.** Skip link, visible keyboard focus, screen-reader-friendly scrambled text, and an optional reduced-motion mode.

## 🛠️ Tech stack

| | |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, static export) + React 19 + TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Animation | [GSAP 3](https://gsap.com/) + ScrollTrigger |
| Scrolling | [Lenis](https://lenis.darkroom.engineering/) |
| Fonts | Inter, JetBrains Mono, Instrument Serif (self-hosted via `next/font`) |

## 🚀 Quick start

**Requires Node.js 20.9 or newer.**

```bash
git clone https://github.com/sharmaram25/cinematic-portfolio.git
cd cinematic-portfolio
npm install
npm run dev
```

Open [http://localhost:8080](http://localhost:8080).

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server on port 8080 |
| `npm run build` | Build a static site into `out/` |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with TypeScript |

## 🎨 Make it yours

Everything below happens in **[`src/config/portfolio.ts`](src/config/portfolio.ts)**. Save the file and the page hot-reloads.

### 1. Identity and SEO

```ts
site: {
  name: "Jane Doe",
  title: "Jane Doe | Product Engineer",
  description: "Portfolio of Jane Doe, product engineer.",
  url: "https://janedoe.dev",   // your deployed URL, used for social cards
  ogImage: "/preview.png",      // 1200×630 image in /public
},
```

### 2. Hero

```ts
hero: {
  firstName: "Jane",
  lastName: "Doe",
  roles: ["Product Engineer", "& Design Technologist"],
  image: "/jane.webp",          // put the file in /public. null hides the portrait
  imageAlt: "Portrait of Jane Doe",
  tag: "SYS.ONLINE.V4",         // small corner label. null hides it
},
```

- The name sizes itself to fit, so long names work.
- For the portrait, use a **transparent cut-out** PNG/WebP around 1200px tall. The bottom fades into the page automatically.

### 3. Colors

```ts
theme: {
  accent: "#FFD700",          // headlines, cursor, highlights
  accentSecondary: "#FFA500", // labels and small details
  background: "#050505",
},
```

Every accent on the site (gradients, the timeline line, the cursor, hover states) follows these values.

### 4. Projects

Add as many as you like. The horizontal reel resizes itself.

```ts
{
  title: "My Project",
  category: "SaaS Platform",
  year: "2025",
  description: "One or two sentences about it.",
  tags: ["Next.js", "Postgres"],
  image: "/projects/my-project.webp", // optional 16:10 screenshot
  visual: "saas",                     // fallback art: "ai" | "saas" | "mobile" | "data" | "code"
  links: { live: "https://…", source: "https://github.com/…" }, // null hides a button
},
```

### 5. Experience

Add as many entries as you like. The curve is generated to fit them.

```ts
{
  role: "Architecting Systems",
  company: "Senior Engineering",
  period: "2023 - Present",
  description: "What you did and why it mattered.",
  skills: ["System Design", "Leadership"],
},
```

### 6. About, skills and contact

- **About:** `about.lines` reveal word by word as you scroll.
- **Skills:** `skills.categories` is a list of `{ title, items }`.
- **Contact:** set `contact.email` and add any number of `contact.socials`.

Text in `about.lines` and `contact.heading` supports light formatting:

| Write | Result |
| --- | --- |
| `*word*` | accent color, serif italic |
| `**word**` | bold white |
| `~word~` | secondary accent color |
| `\n` | line break (`contact.heading`) |

### 7. Motion and accessibility

```ts
motion: {
  respectReducedMotion: false,
},
```

- `false` (default): everyone gets the full cinematic experience.
- `true`: visitors whose OS has *reduce motion* (macOS/iOS) or *animation effects off* (Windows) get a calm, static version.

> **Heads-up for Windows users:** if **Settings → Accessibility → Visual effects → Animation effects** is off and you set this to `true`, the animations will be off on *your* machine too. That's expected.

### 8. Sections and navigation

- Reorder or remove sections in [`src/app/page.tsx`](src/app/page.tsx).
- If you remove a section, also remove its link from `nav` in the config.
- Projects and Experience hide themselves automatically if their lists are empty.

### 9. Favicon

Replace [`src/app/icon.png`](src/app/icon.png).

## 📦 Deployment

`npm run build` outputs a fully static site to `out/`, which you can host anywhere.

**Vercel / Netlify / Cloudflare Pages**

1. Import the repository.
2. Build command: `npm run build`.
3. Output directory: `out`.

**GitHub Pages (project site, e.g. `username.github.io/my-portfolio`)**

Build with the repository name as the base path:

```bash
NEXT_PUBLIC_BASE_PATH=/my-portfolio npm run build
```

Then publish the `out/` folder. Images and links pick up the base path automatically. For a user site (`username.github.io`), no base path is needed.

## 🗂️ Project structure

```
src/
├── config/
│   ├── portfolio.ts      ← edit this
│   └── types.ts
├── app/
│   ├── layout.tsx        # fonts, SEO metadata, theme variables
│   ├── page.tsx          # section order
│   └── globals.css       # design tokens & utilities
├── components/
│   ├── home/Hero.tsx
│   ├── about/About.tsx
│   ├── skills/TechArsenal.tsx
│   ├── projects/         # Projects.tsx, ProjectVisual.tsx
│   ├── experience/Experience.tsx
│   ├── contact/Contact.tsx
│   └── ui/               # Navbar, CustomCursor, SmoothScroll, ScrambleText, RichText
├── hooks/useReveal.ts    # scroll-in reveal used across sections
└── lib/utils.ts
```

## 🤝 Contributing

Issues and pull requests are welcome. Please run `npm run lint` and `npm run typecheck` before opening a PR.

## 📄 License

[MIT](LICENSE). Free to use for personal and commercial portfolios. A credit link is appreciated but not required.

---

**Created for the community by [Ram Sharma](https://twitter.com/ram_dev).**
