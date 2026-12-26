# Ibrahim Javed Abbasi — Portfolio

A premium, animated personal portfolio built with Next.js 16, TypeScript, Tailwind CSS v4, and Framer Motion.

## 1. Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The dev server hot-reloads on save.

To type-check, lint, and build for production:

```bash
npm run lint
npm run build
npm run start   # serve the production build locally
```

## 2. Project structure

```
src/
  app/                  Routes (Next.js App Router)
    page.tsx            Home page — assembles all sections
    layout.tsx           Root layout, fonts, SEO metadata, JSON-LD
    projects/[slug]/     Individual project case-study pages
    api/contact/         Contact form API route
    sitemap.ts, robots.ts
  components/
    sections/            One component per homepage section (Hero, About, Skills,
                         Projects, Experience, Education, Contact)
    layout/               Navbar and Footer
    scene/                 The scroll-driven sky/sea background (WebGL) and the
                           look of each section's scene (scenes.ts)
    ui/                    Icons
  hooks/                 Small scroll and in-view helpers
  data/                  <-- EDIT YOUR CONTENT HERE
    portfolio.ts          Name, positioning, bio, links, SEO copy
    experience.ts          Work experience timeline
    projects.ts             Featured projects
    skills.ts                Skills grouped by category
    education.ts              Education + certifications
    services.ts                 Services + process steps (kept for later; not shown
                                on the current one-page design)
  types/                 Shared TypeScript interfaces for the data above
public/
  images/profile/        Portrait photo(s)
  images/projects/         Project screenshots (add your own)
  images/certificates/      Certificate images (optional)
  resume/                    Resume PDF
```

All editable content lives in `src/data/*.ts` — you should rarely need to touch a component file just to update information.

## 3. How to edit your personal information

Open `src/data/portfolio.ts` and edit the `profile` object: name, positioning, tagline, location, email, hero value proposition, rotating descriptors, about-story paragraphs, and the "what makes me different" blurb.

## 4. How to add/update your GitHub and LinkedIn

Already wired up in `src/data/portfolio.ts` → `socialLinks`. To change them later, edit the `url` fields there:

```ts
export const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/ibi-gif", icon: "github" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ibrahim-abbasi-667134370/", icon: "linkedin" },
  { label: "Email", url: `mailto:${profile.email}`, icon: "email" },
];
```

Any entry left with an empty `url` is automatically hidden everywhere (nav, hero, footer, contact) — no dead links are ever shown.

## 5. How to add a new skill

Open `src/data/skills.ts` and add to the relevant group, or add a new group object to the `skillGroups` array:

```ts
{ category: "AI & Data", skills: ["RAG Systems", "LLM Applications", "Data Science", "Your New Skill"] }
```

## 6. How to add a project

Open `src/data/projects.ts` and add a new object to the `projects` array:

```ts
{
  slug: "your-project-slug",       // becomes /projects/your-project-slug
  title: "Project Title",
  category: "AI / LLM Applications",
  description: "Short description shown on the card.",
  solution: "How you approached it (optional, shown on the case-study page).",
  stack: ["Python", "React"],
  github: "https://github.com/you/repo",   // omit entirely to hide the button
  demo: "https://your-demo-url.com",         // omit entirely to hide the button
  featured: true,
  accent: "violet",                 // "violet" | "cyan" | "amber"
}
```

A case-study page is generated automatically at `/projects/your-project-slug` — no extra routing needed.

## 7. How to add project screenshots

1. Drop the image into `public/images/projects/your-project.png` (or `.jpg`/`.webp`).
2. Add `image: "/images/projects/your-project.png"` to that project in `src/data/projects.ts`.

The screenshot then replaces the drawn "Illustration" preview on the homepage and on the project's detail page. Use a 16:10 image (for example 1280×800) so it fills the frame.

## 8. How to replace your profile picture

The hero uses a background-removed, upper-body cutout — `public/images/profile/ibrahim-hero-cutout.png` (a transparent PNG cropped from `ibrahim-portrait-cutout.png`) — so the portrait stands in front of the sea between the two halves of your name.

To swap in a new photo:

1. Replace `public/images/profile/ibrahim-portrait.jpg` with your new photo (same filename).
2. Generate a new cutout from it (any background remover works — e.g. [remove.bg](https://remove.bg), Photoshop, or a local tool), crop it to head and upper body, and save it as `public/images/profile/ibrahim-hero-cutout.png`.
3. Update `width` and `height` on the `<Image>` in `src/components/sections/Hero.tsx` to the new file's pixel size (currently 541×749).

## 9. How to replace your CV / resume

Replace `public/resume/Ibrahim-Javed-Abbasi-CV.pdf` with your real, full CV (keep the same filename, or update `profile.resumeUrl` in `src/data/portfolio.ts` if you rename it). The current file is a clean placeholder generated from the verified info in this project — swap it for your polished CV whenever you have one.

## 10. How to add certifications

Open `src/data/education.ts` and add to the `certifications` array:

```ts
{
  name: "Certification Name",
  organization: "Issuing Organization",
  date: "2026",                                  // optional
  credentialUrl: "https://verify-link.com",       // optional — omit to hide the "Verify" link
}
```

## 11. How to configure the contact form

The form posts to `src/app/api/contact/route.ts`, which sends mail via the [Resend](https://resend.com) API (no SDK, just a `fetch` call — no extra dependency).

1. Create a free Resend account and get an API key.
2. Create `.env.local` in the project root (never commit this file):

```bash
RESEND_API_KEY=re_your_key_here
CONTACT_TO_EMAIL=i99484217@gmail.com
CONTACT_FROM_EMAIL=Portfolio Contact Form <onboarding@resend.dev>
```

3. Restart the dev server. Until `RESEND_API_KEY` is set, the form returns a friendly "not configured yet" error instead of silently failing — nothing breaks, it just won't deliver mail.

The route also includes basic spam protection: a honeypot field and a per-IP rate limit (5 submissions / 10 minutes).

## 12. How to deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Add the same environment variables from `.env.local` (`RESEND_API_KEY`, etc.) in the Vercel project's Settings → Environment Variables.
4. Deploy. Vercel auto-detects Next.js — no build config needed.

## 13. How to connect a custom domain

In the Vercel project, go to **Settings → Domains**, add your domain, and follow the DNS instructions (usually an `A`/`CNAME` record at your registrar). Also update `siteUrl` in `src/data/portfolio.ts` (`seo.siteUrl`) to your real domain so SEO metadata, the sitemap, and JSON-LD all point to the right place.

## 14. How to update the site later

Most changes are just editing files in `src/data/`. For structural/visual changes, sections live in `src/components/sections/` (one file per section) and are assembled in `src/app/page.tsx` — reorder, add, or remove sections there.

---

## Notes on content accuracy

Every fact on this site (education, experience, projects, skills, GitHub/LinkedIn links) was taken directly from what was provided — nothing was invented. One thing is worth knowing:

- **The resume PDF is a clean placeholder** built from the info available at the time (see step 9) — swap it for your full CV when ready.
