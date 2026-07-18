# Deepesh Mirpuri — AI/ML Engineer Portfolio

A premium dark-mode portfolio website built with Next.js 15, TypeScript, Tailwind CSS v4, and Motion (formerly Framer Motion). Designed for Awwwards-caliber aesthetics with full accessibility, responsive design, and production-ready deployment.

## Features

- **Premium Dark Mode** — Glassmorphism, ambient gradients, and restrained accent glow
- **11 Sections** — Hero, About, Skills, Experience, Projects, Certifications, Education, Social Impact, Achievements, Contact, Footer
- **Project Modals** — In-page animated modals with full detail (Overview, Problem, Solution, Architecture, Tech, Challenges, Results)
- **GitHub Integration** — Server-side API proxy with ISR caching, keyword-matched repos per project
- **Contact Form** — Resend email API with graceful `mailto:` fallback
- **Animated Counters** — Scroll-triggered count-up animations for achievement metrics
- **Certification Carousel** — Auto-scrolling with pause-on-hover and navigation controls
- **Dark/Light Toggle** — Dark is default; light mode available via toggle
- **Full Accessibility** — Focus trap in modals, keyboard navigation, `prefers-reduced-motion` support
- **SEO Optimized** — Open Graph, Twitter Cards, JSON-LD structured data, semantic HTML
- **Custom 404** — Animated not-found page with navigation

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (Strict) |
| Styling | Tailwind CSS v4 |
| Animation | Motion (motion/react) |
| Icons | Lucide React |
| Fonts | Inter + Manrope (next/font) |
| Email | Resend |

## Getting Started

### Prerequisites

- **Node.js** 20.9 or higher
- **npm** 10+

### Installation

```bash
# Clone or navigate to the project
cd "Portfolio Website"

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file with the following variables:

```env
# Resend API key for contact form (optional — falls back to mailto: if not set)
RESEND_API_KEY=

# GitHub token for higher API rate limits (optional — works without it)
GITHUB_TOKEN=

# Your production site URL
NEXT_PUBLIC_SITE_URL=https://deepeshmirpuri.com
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

## Deployment

### Option 1: Vercel (Recommended)

This is the recommended deployment path. Vercel provides native Next.js support including API routes, ISR, and server-side rendering.

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/deepmirpuri7/portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "New Project" → Import your repository
   - Add environment variables (`RESEND_API_KEY`, `GITHUB_TOKEN`, `NEXT_PUBLIC_SITE_URL`)
   - Click "Deploy"

3. **Connect Custom Domain (GoDaddy):**
   - In Vercel Project Settings → Domains → Add your domain (e.g., `deepeshmirpuri.com`)
   - Vercel will provide DNS records (A record or CNAME)
   - In GoDaddy DNS Settings, update the records to point to Vercel:
     - **A Record:** `@` → `76.76.21.21`
     - **CNAME:** `www` → `cname.vercel-dns.com`
   - Wait for DNS propagation (usually 5–30 minutes)

### Option 2: Static Export (GoDaddy Hosting)

Use this **only** if you must host directly on GoDaddy's shared hosting (not just use GoDaddy as a domain registrar). This drops API routes and ISR.

1. **Update `next.config.ts`:**
   ```typescript
   const nextConfig: NextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
     },
   };
   ```

2. **Remove API routes** (`app/api/` directory) — they won't work in static export.

3. **Update GitHub integration** to fetch client-side instead of via the API route.

4. **Update contact form** to use `mailto:` directly (no server-side handler).

5. **Build and export:**
   ```bash
   npm run build
   ```
   The static site will be in the `out/` directory. Upload its contents to GoDaddy.

> ⚠️ **Note:** Static export loses server-side GitHub API caching, ISR, email API routing, and other server features. The Vercel path is strongly recommended.

## Assets to Replace

Before going live, replace these placeholder files with real assets:

| File | Description | Dimensions |
|---|---|---|
| `public/resume.pdf` | Your actual resume PDF | Standard letter/A4 |
| `public/og-image.svg` | Open Graph social sharing image | 1200 × 630 px (replace with PNG/JPG) |
| `public/favicon.svg` | Site favicon | 32 × 32 px (or use .ico) |
| Project screenshots | Add to project modals | 16:9 aspect ratio recommended |

Look for `TODO: replace` comments in the codebase for all placeholder locations.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout (fonts, SEO metadata, JSON-LD)
│   ├── page.tsx            # Home page (assembles all sections)
│   ├── not-found.tsx       # Custom 404 page
│   ├── globals.css         # Design system (Tailwind v4 @theme tokens)
│   └── api/
│       ├── github/route.ts # GitHub API proxy (ISR cached)
│       └── contact/route.ts# Contact form handler (Resend + fallback)
├── components/
│   ├── nav/                # Sticky glass navbar
│   ├── hero/               # Hero section + particle background
│   ├── about/              # Professional summary
│   ├── skills/             # Categorized skill badges
│   ├── experience/         # Vertical timeline
│   ├── projects/           # Project cards, modal, filtering
│   ├── certifications/     # Animated carousel
│   ├── education/          # Education timeline
│   ├── social-impact/      # NGO & outreach work
│   ├── achievements/       # Animated counters
│   ├── contact/            # Contact form + links
│   ├── footer/             # Compact footer
│   └── ui/                 # Reusable UI components
├── lib/
│   ├── github.ts           # GitHub API fetch + repo matching
│   ├── projects-data.ts    # Project content data
│   ├── experience-data.ts  # Experience entries
│   ├── skills-data.ts      # Skill categories
│   ├── certifications-data.ts # Certification list
│   ├── metadata.ts         # SEO constants
│   └── utils.ts            # Shared utilities
└── public/
    ├── resume.pdf          # Resume download (TODO: replace)
    ├── favicon.svg         # Site favicon
    └── og-image.svg        # OG social image (TODO: replace)
```

## License

© 2026 Deepesh Mirpuri. All rights reserved.
