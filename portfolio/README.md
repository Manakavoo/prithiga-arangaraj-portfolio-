# Prithiga Arangaraj — Data Analyst Portfolio

A premium, SaaS-styled portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, and shadcn/ui-style components. Every section reads from a single data file, so you can restyle your entire site's content without touching any component.

## ✨ Highlights

- Glassmorphism cards, animated gradients, ambient mouse glow, and a custom cursor
- Fully data-driven — edit `data/portfolio.ts` and the whole site updates
- Dark/light theme toggle (dark by default, matching the SaaS aesthetic)
- Animated hero with a live "dashboard" signature visual (typing effect, animated line/bar charts)
- Scroll-reveal animations, animated counters, animated skill bars, animated certification timeline
- Project filtering + search
- Loading screen, back-to-top button, glass navbar with mobile menu
- SEO: `metadata`, Open Graph, Twitter cards, `robots.ts`, `sitemap.ts`, favicon
- Accessible: semantic HTML, ARIA labels, visible focus states, `prefers-reduced-motion` support

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build for production:

```bash
 
```

## ✏️ Editing your content

Open **`data/portfolio.ts`** — this is the single source of truth for the entire site:

- `name`, `role`, `headline`, `subtitle`, `email`, `phone`, `resumeUrl`
- `navItems` — top navigation links
- `socialLinks` — LinkedIn / GitHub / LeetCode (icons map automatically)
- `about` — summary paragraphs + stat cards (Projects, Dashboards, Technologies, Certifications)
- `skills` — grouped skill categories with proficiency levels (used for animated progress bars)
- `projects` — each project's tech stack, description, features, images, GitHub/live links, and category (used by the filter buttons)
- `certificates` — rendered in the animated timeline
- `education` — degree, institution, score
- `experience` — reserved for future roles; add entries and a matching section if needed

Because every component imports from `data/portfolio.ts` and `types/index.ts`, adding a new project or certificate is just adding an object to the relevant array — no JSX to touch.

## 🖼️ Replacing images

Swap these files in `/public` with your own (keep the same filenames, or update the paths in `data/portfolio.ts`):

| File | Used for |
|---|---|
| `profile.jpg` | About section portrait |
| `hero-image.png` | Reserved hero background asset |
| `project1.png` / `project2.png` / `project3.png` | Project card thumbnails |
| `og-image.png` | Open Graph / Twitter share image |
| `favicon.ico` | Browser tab icon |
| `resume.pdf` | Downloaded/previewed from the Resume section and hero button |

The images currently in `/public` are generated placeholder graphics — replace them with real screenshots/photos before shipping.

## 🎨 Design tokens

Colors, typography, and effects are defined as CSS variables in `app/globals.css` (`:root` for dark, `.light` for light mode) and wired into Tailwind via `tailwind.config.ts`. Update the HSL values there to change the whole site's palette in one place.

- Display font: Space Grotesk (`--font-display`)
- Body font: Inter (`--font-body`)
- Mono/data font: JetBrains Mono (`--font-mono`)

## 📁 Project structure

```
app/                Route files: layout, page, globals.css, robots.ts, sitemap.ts
components/          All UI sections + shared building blocks
components/ui/       Small shadcn-style primitives (Button, Card, Input, Textarea, Label, Badge)
data/portfolio.ts    ← Single source of truth for all content
hooks/               use-typing-effect
lib/                 utils (cn helper), icons (icon maps)
public/              Images, favicon, resume.pdf
types/               Shared TypeScript interfaces for the data file
```

## 📬 Contact form

The contact form in `components/contact.tsx` is presentation-ready and simulates a submission on the client. To make it send real emails, connect `handleSubmit` to an API route or a service like Formspree, EmailJS, or Resend — the form already collects `name`, `email`, `subject`, and `message`.

## 🧠 Notes

- Update `siteUrl` in `data/portfolio.ts` before deploying, so metadata/OG/sitemap URLs are correct.
- Deploy easily on Vercel: `vercel deploy`.
