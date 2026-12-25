# Amanitex Enterprise — Corporate Website

Production-ready corporate website for **Amanitex Enterprise**, built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion. Designed to support business verification, including Apple Developer Organization enrollment.

## Tech Stack

- **Next.js 16** (App Router, static export)
- **TypeScript**
- **Tailwind CSS v4** (CSS-based theme, gold/charcoal brand palette in `src/app/globals.css`)
- **Framer Motion** (scroll reveals, animated stat counters, mobile nav transitions)
- **next-themes** (light/dark mode with system preference detection)
- **lucide-react** (icons)

## Project Structure

```
src/
  app/
    layout.tsx            Root layout, fonts, SEO metadata, JSON-LD
    page.tsx               Home
    about/page.tsx          About Us
    founder/page.tsx        Kwaku Amanin: experience, skills, education
    services/page.tsx       Services
    projects/page.tsx       Projects
    contact/page.tsx        Contact
    privacy-policy/page.tsx
    terms-and-conditions/page.tsx
    not-found.tsx
    sitemap.ts / robots.ts / manifest.ts 
    globals.css
  components/
    layout/                Navbar, Footer
    theme-provider.tsx, theme-toggle.tsx
    ui/                    Button, Container, Reveal, StatCounter,
                            ServiceCard, ProjectCard, ContactForm, PageHero, icon-map
  lib/
    constants.ts            Single source of truth for company info,
                             nav links, services, projects, stats, etc.
legacy-static-site/         Previous plain HTML/CSS/JS version (kept for reference)
```

Update `src/lib/constants.ts` to change company details, services, or projects across the whole site, and `src/lib/founder.ts` to change the Founder page.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Lint

```bash
npm run build   # production build (static-optimized)
npm run lint    # ESLint
npx serve out   # preview the built site locally
```

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and publishes the site every time you push to `main`.

1. On GitHub, create an empty **public** repository. Name it `kw-ops.github.io` to get the address `https://kw-ops.github.io/`. Any other name gives `https://kw-ops.github.io/<name>/`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. In this folder, run:

   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio website"
   git remote add origin https://github.com/kw-ops/kw-ops.github.io.git
   git push -u origin main
   ```

4. Watch the **Actions** tab. When the run turns green, the site is live.

The workflow works out the site address by itself, so nothing in the code changes if you rename the repository or add a custom domain in Settings → Pages.

## Still To Add

- A legal review of the privacy policy and terms pages.
