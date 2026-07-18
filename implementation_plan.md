# Deepesh Mirpuri — AI/ML Engineer Portfolio Website

## Goal

Build a production-ready, Awwwards-caliber dark-mode portfolio website for Deepesh Mirpuri, an AI/ML Engineer. The site must showcase experience, projects, skills, and achievements with premium aesthetics, flawless responsiveness, and full accessibility.

---

## Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | **Next.js 15** (App Router) | Latest stable via `create-next-app` |
| Language | **TypeScript** | Strict mode |
| Styling | **Tailwind CSS v4** | CSS-first config via `@theme` directive — no `tailwind.config.js` |
| Animation | **Motion** (formerly Framer Motion) | `motion/react` imports, `"use client"` boundaries |
| Icons | **Lucide React** | Tree-shakable SVG icons |
| Fonts | **`next/font/google`** | Inter (body) + Manrope (display headings) |
| Email | **Resend** | Graceful fallback to `mailto:` if no API key |
| Deployment | **Vercel** (primary) | GoDaddy as DNS registrar only |

---

## Architecture & File Structure

```
Portfolio Website/
├── app/
│   ├── layout.tsx              # Root layout: fonts, metadata, theme provider
│   ├── page.tsx                # Home page: assembles all sections
│   ├── not-found.tsx           # Custom 404 page
│   ├── api/
│   │   ├── github/route.ts     # Server-side GitHub API proxy (ISR cached)
│   │   └── contact/route.ts    # Contact form handler (Resend + mailto fallback)
│   └── globals.css             # Tailwind v4 imports + design tokens + custom styles
├── components/
│   ├── nav/Navbar.tsx           # Sticky glass nav with hamburger
│   ├── hero/Hero.tsx            # Full-viewport hero with animated gradient
│   ├── hero/ParticleBackground.tsx # Canvas-based particle animation
│   ├── about/About.tsx          # Professional summary
│   ├── skills/Skills.tsx        # Categorized skill badges with reveal
│   ├── experience/Experience.tsx # Vertical timeline
│   ├── projects/Projects.tsx    # Project cards grid
│   ├── projects/ProjectCard.tsx # Individual glassmorphism card
│   ├── projects/ProjectModal.tsx # Full project detail modal
│   ├── certifications/Certifications.tsx # Carousel
│   ├── education/Education.tsx  # Timeline cards
│   ├── social-impact/SocialImpact.tsx # NGO + outreach
│   ├── achievements/Achievements.tsx # Animated counters
│   ├── contact/Contact.tsx      # Contact form + links
│   ├── footer/Footer.tsx        # Compact footer
│   ├── ui/ScrollReveal.tsx      # Reusable scroll-reveal wrapper
│   ├── ui/AnimatedCounter.tsx   # Counter animation component
│   ├── ui/SectionHeading.tsx    # Consistent section title styling
│   ├── ui/ScrollProgress.tsx    # Top scroll progress bar
│   ├── ui/BackToTop.tsx         # Back-to-top floating button
│   ├── ui/PageLoader.tsx        # Animated page loader
│   ├── ui/SkeletonCard.tsx      # Skeleton loading state
│   └── ui/ThemeToggle.tsx       # Dark/light toggle
├── lib/
│   ├── github.ts               # GitHub API fetch + repo matching logic
│   ├── projects-data.ts        # Static project data from Section 1
│   ├── experience-data.ts      # Experience entries
│   ├── skills-data.ts          # Skills categorized
│   ├── certifications-data.ts  # Certifications list
│   ├── metadata.ts             # SEO metadata constants
│   └── utils.ts                # Shared utilities (cn, etc.)
├── public/
│   ├── resume.pdf              # Placeholder (TODO: replace)
│   ├── favicon.svg             # Generated SVG favicon
│   └── og-image.svg            # Generated OG image placeholder
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
├── .env.example
└── README.md
```

---

## Proposed Changes

### Phase 1 — Project Scaffolding

#### [NEW] Project initialization
- Run `npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --use-npm` to scaffold
- Install additional dependencies: `motion`, `lucide-react`, `resend`
- Remove default boilerplate content

---

### Phase 2 — Design System & Global Styles

#### [MODIFY] [globals.css](file:///c:/Users/deepe/Desktop/Portfolio%20Website/app/globals.css)
- Tailwind v4 `@import "tailwindcss"` + `@theme` directive with all design tokens:
  - Colors: `#050505`, `#0B0B0B`, `#121212`, accent `#5B8CFF`, gradient to `#7F5AF0`
  - Typography scale with `clamp()` for responsive headings
  - Glass panel utilities, glow effects, custom scrollbar
  - `prefers-reduced-motion` global handling
  - Light mode theme overrides (dark is default)

---

### Phase 3 — Layout & Navigation

#### [MODIFY] [layout.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/app/layout.tsx)
- Root layout with Inter + Manrope via `next/font/google`
- JSON-LD structured data (`Person` + `WebSite`)
- Full SEO metadata (title, description, OG, Twitter Cards)
- Theme provider for dark/light toggle
- Page loader, scroll progress bar

#### [NEW] [Navbar.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/nav/Navbar.tsx)
- Sticky position with glass blur background
- "DM" logo mark
- Links to all 11 sections with active-section indicator (IntersectionObserver)
- Smooth scroll on click
- Animated hamburger menu on mobile with slide-in drawer
- `prefers-reduced-motion` respected

---

### Phase 4 — All Page Sections (top to bottom)

#### [NEW] [Hero.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/hero/Hero.tsx)
- Full viewport height
- Large display type: "Deepesh Mirpuri" with `clamp(2.5rem, 6vw, 5.5rem)`
- Subhead: "AI • Machine Learning • Software Engineering"
- Tagline from Section 1
- 3 CTA buttons: View Projects / Download Resume / Contact Me
- Scroll indicator animation
- Quick links: Email, LinkedIn, GitHub with hover animations

#### [NEW] [ParticleBackground.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/hero/ParticleBackground.tsx)
- Canvas-based subtle particle/gradient animation
- Low GPU cost, pauses under `prefers-reduced-motion`
- Radial ambient gradients with accent colors

#### [NEW] [About.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/about/About.tsx)
- Rewritten professional summary (polished voice, all facts preserved)
- Scroll-reveal animation

#### [NEW] [Skills.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/skills/Skills.tsx)
- 7 categories from Section 1
- Animated badge/pill reveal on scroll
- Staggered entrance animation

#### [NEW] [Experience.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/experience/Experience.tsx)
- Premium vertical timeline design
- 4 roles with exact titles, companies, durations, bullet metrics
- Alternating left/right on desktop, single-column on mobile
- Animated dot + connecting line

#### [NEW] [Projects.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/projects/Projects.tsx) + [ProjectCard.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/projects/ProjectCard.tsx) + [ProjectModal.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/projects/ProjectModal.tsx)
- 5 project cards with glassmorphism styling
- Filter by tech tag
- Click opens animated modal (not route change):
  - Blur + dim background overlay
  - Spring transition in/out
  - Full content: Overview, Problem, Solution, Architecture, Tech, Challenges, Result
  - Focus trap + Escape/click-outside close + return focus
  - GitHub button (live-linked or "Built at Pulse Telesystems — code proprietary" badge)
  - Live Demo button (disabled gracefully if no URL)

#### [NEW] [Certifications.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/certifications/Certifications.tsx)
- Animated carousel with all 8 certifications
- Auto-scroll with pause on hover
- Manual navigation dots/arrows

#### [NEW] [Education.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/education/Education.tsx)
- Timeline card for Loyola College (primary) + school (compact)

#### [NEW] [SocialImpact.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/social-impact/SocialImpact.tsx)
- BLOOM India + Loyola Outreach with exact copy from Section 1
- Impact metric highlights

#### [NEW] [Achievements.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/achievements/Achievements.tsx)
- 8 animated counters from the curated metric list
- Count-up animation triggered on scroll into view
- Only runs once per page load

#### [NEW] [Contact.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/contact/Contact.tsx)
- Name / Email / Message form with client-side validation
- Posts to `/api/contact` route
- Falls back to `mailto:` if no Resend API key
- Direct links: email, LinkedIn, GitHub

#### [NEW] [Footer.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/footer/Footer.tsx)
- Quick section links, social icons, copyright

---

### Phase 5 — API Routes

#### [NEW] [route.ts (GitHub)](file:///c:/Users/deepe/Desktop/Portfolio%20Website/app/api/github/route.ts)
- Server-side fetch to `https://api.github.com/users/deepmirpuri7/repos`
- ISR caching with `revalidate: 3600`
- Maps repos to projects by keyword matching
- Returns structured data with name, description, language, stars, forks, updated_at
- Graceful fallback if rate-limited or no match

#### [NEW] [route.ts (Contact)](file:///c:/Users/deepe/Desktop/Portfolio%20Website/app/api/contact/route.ts)
- Accepts POST with name, email, message
- Input validation
- Sends via Resend if API key exists
- Returns appropriate status codes
- Falls back gracefully if no key configured

---

### Phase 6 — Data Files

#### [NEW] [projects-data.ts](file:///c:/Users/deepe/Desktop/Portfolio%20Website/lib/projects-data.ts)
All 5 projects with full modal content derived from Section 1

#### [NEW] [experience-data.ts](file:///c:/Users/deepe/Desktop/Portfolio%20Website/lib/experience-data.ts)
4 experience entries with exact metrics

#### [NEW] [skills-data.ts](file:///c:/Users/deepe/Desktop/Portfolio%20Website/lib/skills-data.ts)
7 skill categories

#### [NEW] [certifications-data.ts](file:///c:/Users/deepe/Desktop/Portfolio%20Website/lib/certifications-data.ts)
8 certifications

#### [NEW] [metadata.ts](file:///c:/Users/deepe/Desktop/Portfolio%20Website/lib/metadata.ts)
SEO constants: title, description, keywords, OG data

---

### Phase 7 — Shared UI Components

#### [NEW] Multiple files in [components/ui/](file:///c:/Users/deepe/Desktop/Portfolio%20Website/components/ui/)
- `ScrollReveal.tsx` — Reusable motion wrapper with IntersectionObserver
- `AnimatedCounter.tsx` — Count-up animation with scroll trigger
- `SectionHeading.tsx` — Consistent gradient-accented section titles
- `ScrollProgress.tsx` — Top-of-page progress bar
- `BackToTop.tsx` — Floating button, appears after scroll
- `PageLoader.tsx` — Initial page load animation
- `SkeletonCard.tsx` — Loading skeleton for GitHub data
- `ThemeToggle.tsx` — Dark/light mode switch (dark default)

---

### Phase 8 — SEO, Metadata & Assets

#### [NEW] [favicon.svg](file:///c:/Users/deepe/Desktop/Portfolio%20Website/public/favicon.svg)
"DM" monogram SVG favicon in accent gradient

#### [NEW] [og-image.svg](file:///c:/Users/deepe/Desktop/Portfolio%20Website/public/og-image.svg)
1200×630 OG image placeholder with name + title

#### [NEW] [resume.pdf](file:///c:/Users/deepe/Desktop/Portfolio%20Website/public/resume.pdf)
Placeholder file (TODO: replace with real resume)

#### [NEW] [not-found.tsx](file:///c:/Users/deepe/Desktop/Portfolio%20Website/app/not-found.tsx)
Custom 404 page with animation and link back home

---

### Phase 9 — Configuration & Documentation

#### [MODIFY] [next.config.ts](file:///c:/Users/deepe/Desktop/Portfolio%20Website/next.config.ts)
- Image optimization config
- Headers for security

#### [NEW] [.env.example](file:///c:/Users/deepe/Desktop/Portfolio%20Website/.env.example)
- `RESEND_API_KEY`
- `GITHUB_TOKEN` (optional, for higher rate limits)
- `NEXT_PUBLIC_SITE_URL`

#### [NEW] [README.md](file:///c:/Users/deepe/Desktop/Portfolio%20Website/README.md)
- Install steps
- Local dev command
- Environment variables
- Both deployment paths (Vercel + static export)
- Assets to replace checklist

---

## Key Design Decisions

1. **Tailwind CSS v4** — Uses CSS-first configuration with `@theme` directive instead of `tailwind.config.js`. All design tokens defined in `globals.css`.

2. **Motion (not Framer Motion)** — The library has been renamed. Using `motion/react` imports with `"use client"` boundaries for all animated components.

3. **Dark mode default** — Dark theme is the hero state. Light mode available via toggle but dark is always the initial experience.

4. **No `src/` directory** — Keeping the flat `app/` + `components/` + `lib/` structure at root for simplicity, matching the user's specified file tree.

5. **VoiceFlow IVR + Caller Intent** — These two projects show a "Built at Pulse Telesystems — code proprietary" badge instead of GitHub links, since they were built during a company internship.

6. **Contact form fallback** — If `RESEND_API_KEY` is not set, the form gracefully falls back to opening the user's email client via `mailto:`.

---

## Verification Plan

### Automated
```bash
npm run build     # Verify zero build errors
npm run lint      # ESLint passes
```

### Manual
- Run `npm run dev` and verify all 13 sections render with real data
- Test responsive breakpoints: mobile (375px), tablet (768px), laptop (1024px), desktop (1440px)
- Verify dark/light toggle works
- Test project modal: open, close via Escape/click-outside/button, keyboard navigation
- Test contact form: validation, submission, fallback to mailto
- Verify GitHub API integration with skeleton loading states
- Test `prefers-reduced-motion` disables animations
- Verify all links (LinkedIn, GitHub, email) are correct
- Check 404 page at `/nonexistent-route`

---

## Open Questions

> [!NOTE]
> **No blocking questions** — The user's brief is comprehensive enough to proceed. All ambiguities have been resolved using the specified defaults (Vercel deployment, dark mode default, Resend with mailto fallback).

The brief specifies the user explicitly wants Tailwind CSS, which overrides the default guideline of vanilla CSS. Proceeding with Tailwind CSS v4 as requested.
