# DevxKamlesh — Full Stack Developer Portfolio

A modern, premium, fully responsive portfolio for **Kamlesh Choudhary** — Full Stack Web Developer (MERN / React / Next.js / TypeScript).

Built with the Next.js App Router, Tailwind CSS, Framer Motion, and a shadcn-style component system. Dark mode, full SEO, structured data, and a 95+ Lighthouse target.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 3 with CSS variables (black / white / slate + indigo accent)
- **Animations:** Framer Motion (scroll reveals, page transitions, hover effects)
- **Icons:** Lucide React
- **Fonts:** Geist + Inter
- **Theme:** next-themes (dark mode, default dark)

## Requirements

- **Node.js 18.18+** (Node 20 recommended — see `.nvmrc`)
- npm (or pnpm / yarn)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. (optional) configure your site URL for SEO
cp .env.example .env.local      # then edit NEXT_PUBLIC_SITE_URL

# 3. Start the dev server
npm run dev
```

Open **http://localhost:3000** in your browser.

## Available Scripts

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Start the development server                 |
| `npm run build` | Create an optimized production build         |
| `npm run start` | Run the production build locally             |
| `npm run lint`  | Run ESLint                                   |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout: fonts, metadata, JSON-LD, theme
│   ├── page.tsx              # Home page (assembles all sections)
│   ├── globals.css           # Design tokens + global styles
│   ├── opengraph-image.tsx   # Dynamic OG image
│   ├── twitter-image.tsx     # Twitter card image
│   ├── icon.tsx / apple-icon.tsx
│   ├── sitemap.ts / robots.ts / manifest.ts
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── sections/             # Hero, About, Skills, TechStack, Projects,
│   │                         # Experience, GithubActivity, Testimonials, Contact
│   ├── ui/                   # Button, Badge, Card, SectionHeading (reusable)
│   ├── theme-provider.tsx / theme-toggle.tsx
└── lib/
    ├── site.ts               # Central site config (name, links, SEO)
    ├── data.ts               # All portfolio content (skills, projects, etc.)
    ├── animations.ts         # Shared Framer Motion variants
    ├── structured-data.ts    # JSON-LD schemas
    └── utils.ts              # cn() class helper
public/
├── favicon.svg
└── resume.pdf                # Generated via scripts/make_resume.py
```

## Customizing Content

Almost all content lives in two files — no need to touch components:

- **`src/lib/site.ts`** — name, brand, role, email, GitHub link, and the public
  `url` used for SEO. **Set `url` (or `NEXT_PUBLIC_SITE_URL`) to your real domain.**
- **`src/lib/data.ts`** — about text, skills, tech stack, projects, experience,
  testimonials, and stats.

To update the **resume PDF**, edit `scripts/make_resume.py` and run:

```bash
python3 scripts/make_resume.py
```

…or simply replace `public/resume.pdf` with your own file.

## Deploy to Vercel (recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. (Optional) add an env var `NEXT_PUBLIC_SITE_URL` = your production URL.
4. Click **Deploy**. Next.js is auto-detected — no extra config needed.

## Features

- Hero · About · Skills · Tech Stack · Featured Projects (with filtering) ·
  Experience · GitHub Activity · Testimonials · Contact · Footer
- Dark mode, animated hero, resume download, GitHub link, contact form
- Full SEO: Open Graph, Twitter cards, JSON-LD structured data, sitemap, robots
- Accessible (WCAG-minded): skip link, focus rings, reduced-motion support
- Responsive across mobile, tablet, and desktop

---

Built with Next.js, Tailwind CSS & Framer Motion.
