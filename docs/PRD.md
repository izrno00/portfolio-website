# Product Requirements Document — Ivan Zrno Portfolio

> **Status:** Draft v1 · **Last updated:** 2026-12-03
> **Owner:** Ivan Zrno
> **Companion doc:** [UI-rules.md](./UI-rules.md). Every visual decision follows it.

---

## 1. Overview

This is the portfolio and lead-generation website for **Ivan Zrno**, a freelance web developer. It has one business job: **turn visitors into booked strategy calls** (free, 30 minutes, through Calendly).

The site presents three services, shows three case studies as proof of ability, and makes it easy to reach Ivan. The visual style is modern, minimalist and monochrome, based on the reference hero: a large semi-bold headline, a black-and-white portrait, a thin vertical side rail and plenty of whitespace.

### 1.1 Goals
| # | Goal | How we measure it (no analytics, so these are qualitative and Lighthouse-based) |
|---|------|------|
| G1 | Get strategy calls booked | A "Book a Call" CTA is visible on every page and in the header, and leads to the booking panel on the contact page |
| G2 | Show credibility through case studies | 3 complete case study pages with a consistent structure |
| G3 | Show what a CRO developer can build: a fast, clean, high-converting site | Lighthouse ≥ 95 in all 4 categories; minimal JS |
| G4 | Make the site easy to maintain | Case studies in a content collection; design tokens in one place |

### 1.2 Target audience
- **Home service business owners** who need a website that converts, or internal software (inquiry handling, invoicing, automation).
- **Startup founders** who need an MVP or SaaS product built.

---

## 2. Services

The site presents three services. **Ivan writes the service copy (deliverables, timelines, ideal client).** Until then agents use clearly marked placeholder text.

| Service | Short name | Related case studies |
|---|---|---|
| Website development with a focus on CRO (conversion rate optimization) | CRO Websites | Brew & Bean |
| Custom software for businesses | Custom Business Software | Flowdesk, Payable |
| SaaS development for startup founders | SaaS Development | Flowdesk, Payable |

**No prices** are shown anywhere on the site.

---

## 3. Tech stack and decisions

| Area | Decision |
|---|---|
| Framework | **Astro 7**, static output (`output: 'static'`, the default). Only the booking endpoint (`src/pages/api/booking.ts`) runs on the server |
| Styling | **Tailwind CSS v4** via `@tailwindcss/vite` (already registered in `astro.config.mjs`). CSS-first config: tokens live in `@theme` inside `src/styles/global.css`. **No `tailwind.config.js`.** |
| Font | **Montserrat**, self-hosted via `@fontsource-variable/montserrat` (no Google Fonts CDN request) |
| Client JS | Only where needed: mobile menu toggle, booking panel, optional motion. React is allowed for shadcn/21st.dev components (`src/components/ui/*.tsx`). Render them without a `client:*` directive unless they need JavaScript, so no React reaches the browser. |
| Content | Astro **content collection** `work` for case studies (Markdown, `glob` loader) |
| Images | `astro:assets` `<Image>` / `<Picture>` from `src/assets/`, served as AVIF/WebP |
| Booking | Our own booking panel on `/contact`, connected to Ivan's **Calendly** event through the Calendly API. The key is `CALENDLY_TOKEN` in `.env` and must never reach the browser |
| Hosting | **Netlify**, with the `@astrojs/netlify` adapter for the booking endpoint |
| Analytics | **None** |
| Language | **English only**, `<html lang="en">`; no i18n |
| Blog | **None**, not planned |

### 3.1 Current repo state (as of this doc)
- `astro.config.mjs`: Tailwind Vite plugin registered ✅
- `src/styles/global.css`: contains `@import "tailwindcss";` ✅, but **no page or layout imports it yet** ❌. M1 must import it in `BaseLayout.astro`.
- `src/pages/index.astro`: Astro starter placeholder.
- `public/images/Image (1).webp`: the hero portrait (1760×2352, already grayscale, pure white background). **Move and rename it** to `src/assets/images/ivan-zrno-portrait.webp` so Astro can optimize it. Files in `public/` are not optimized, and the space in the filename is fragile.

---

## 4. Sitemap and navigation

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Hero, services overview, about, featured work, (optional) process, final CTA |
| `/services` | Services | 3 service blocks, optional process, CTA |
| `/about` | About | Text only, no photo |
| `/contact` | Contact | Booking panel, email and LinkedIn |
| `/work/flowdesk` | Case study | Template-driven |
| `/work/payable` | Case study | Template-driven |
| `/work/brew-and-bean` | Case study | Template-driven |
| `/404` | Not found | Minimal, on-brand, link home |

**Header navigation (in this order):** Home · Services · About · My Work · Contact. The right side holds **Book a Call ↗** (to `/contact`, and hidden on that page).
- Services, About and My Work scroll to their sections on the home page (`/#services`, `/#about`, `/#work`).
- The logo (the IZ monogram) links to `/`.

**Footer:** logo, nav links repeated, email address, LinkedIn and GitHub with their icons, © year. No Book a Call link, since the final CTA sits right above it.

---

## 5. Page requirements

### 5.1 Home (`/`)

**Hero.** Must closely match the reference screenshot's layout and feel.
- Header: logo at left with the nav beside it; **"Book a Call ↗"** underlined link at right.
- Left **vertical side rail**: rotated text **"Web Developer"** at top, a thin vertical line, **"2022"** at bottom (the year Ivan started).
- Headline (the page's `h1`): **"Websites that win the work. Software that handles it."** Large, semi-bold (600), tight tracking, on two lines, one sentence per line (four lines on phones).
- Supporting line under the headline, using the reference's em-dash pattern: **"— I'm Ivan Zrno, a web developer building websites and custom software for home service businesses and startup founders."** From `md` up it breaks after "software".
- Primary CTA: **Book a Call** button (to `/contact`), with a → on hover.
- **"Scroll down ↓"** link at bottom-left, anchored to the next section.
- Right side: the black-and-white portrait, large, anchored to the bottom edge of the hero.
- **Not included:** stats ("+200 projects"), testimonials, client logos, tech-stack badges.

**Services overview.** Title: **"Results I help you achieve"**, with the Book a Call button to its right (below it on phones). Three cards (icon, number, service name, title, summary, tags) with Ivan's final copy. Link each card to `/services#<service>` once that page is built (M4).

**About** (`id="about"`). Title: **"Who you'll work with"**. Black-and-white photo of Ivan on the left, his intro text and the Book a call button on the right (photo first on phones).

**Featured work** (`id="work"`). Title: **"Projects I've built"**, with the Book a Call button placed as in the services overview. Three case study cards (Flowdesk, Payable, Brew & Bean), each with a full-color cover that scrolls through the landing page on hover, plus an eyebrow (category · project), an outcome headline, a one-sentence subtitle and a link to the case study. Pulled from the `work` collection sorted by `order`.

**How I work (optional).** A process section (e.g. Discovery → Strategy → Design → Build → Launch → Optimize). Build it as a self-contained component behind a simple boolean so it can be removed without layout work. Steps to be confirmed by Ivan.

**Final CTA.** A dark panel with centered text: **"More work, less paperwork"** (eyebrow), **"Let's get your business working for you."** (headline), the Book a call button and **"No commitment. Just a conversation about what you need."** Book a call is the only action. The Services, About and case study pages end with this same section and text (`FinalCta.astro`).

### 5.2 Services (`/services`)
- Page intro (h1 + short line).
- Three service blocks with anchor IDs `#cro-websites`, `#custom-software`, `#saas-development`. Each holds a title, description, what's included and ideal client (all copy TBD by Ivan), plus links to related case studies.
- Optional "How I work" section (the same component as on Home).
- Closing CTA.
- **No prices, no tech-stack section.**

### 5.3 About (`/about`)
- Content: name, age *(placeholder, Ivan to provide)*, what Ivan specializes in, what working with him is like.
- **No photo.** Ivan's photo appears only on the home page, in the hero and the about section.
- Typography-led layout (large intro statement plus text columns), then a closing CTA.

### 5.4 Contact (`/contact`)
The header's Contact link and every Book a Call button lead here.
- Headline (`h1`): **"Book a free strategy call."**, with **"— 30 minutes to talk through your business, what's slowing it down and what to do next."** below it. From `sm` up it breaks after "business,".
- **What happens next**: three short steps.
- **Prefer messages?**: Ivan's email and LinkedIn. There is no separate message form.
- **Booking panel** (`Booking.astro`), beside the text from `lg` up and right after the intro on smaller screens. It shows one step at a time: day → time → details → confirmation.
  - Fields: **Name**, **Email** and an optional note that helps Ivan prepare. No guests. The note is the answer to the first question on the Calendly event.
  - The visitor's time zone is detected and can be changed. Visitors in the Americas see 2:30 pm and weeks from Sunday, everyone else 14:30 and weeks from Monday.
  - A privacy note under the fields says Calendly processes the details, with a link to its privacy policy.
  - Calendly sends the confirmation and calendar invite.
  - If open days don't load, a booking fails or JS is off, the panel links to Ivan's Calendly page. Calendly's free plan allows 5 bookings a day through the API.
  - Honeypot field for spam (`botcheck`).

### 5.5 Case studies (`/work/[slug]`)
All three use **one shared template**. Copy and visuals will come from Ivan; until then, use placeholder content and neutral placeholder image blocks.

**Content collection:** `src/content/work/*.md`, defined in `src/content.config.ts` with the `glob` loader. The entry id (from the filename) is the URL slug. The schema is in `src/content.config.ts`.

| Frontmatter field | Type | Example |
|---|---|---|
| `title` | string | `Flowdesk` |
| `category` | enum: `Website` \| `Custom software` \| `SaaS` | `Custom software` |
| `eyebrow` | string, typed as shown on the card | `CUSTOM SOFTWARE · FLOWDESK` |
| `headline` | string, outcome-focused card title | `Capture more opportunities while reducing administrative workload.` |
| `summary` | string (one sentence, the card subtitle and meta description) | `Helps service businesses manage inquiries, respond faster, and turn more potential customers into paying clients.` |
| `summaryBreakAfter` | string, optional: the words the subtitle's first line ends with on wide cards | `respond faster,` |
| `cover` | image (via `image()` schema helper): full-length landing page screenshot, 1280px wide | `../../assets/images/work/flowdesk.webp` |
| `order` | number | `1` |
| `caseStudy` | object, optional: the live `url`, `services`, the `hero` image with its `heroAlt`, and the `sections` (title, text, image, alt) | see `flowdesk.md` |

**Page structure (fixed order):**
1. **Top**: eyebrow, `headline` as the title, **Visit live website** button to its right (below it on small screens), the services, then a large image (a device mockup)
2. **Challenge**, **Outcome**, **Result**: the title on the left, text and an image on the right. From `lg` up the title stays in place while its text and image scroll past
3. **View other projects**: the cards of the other two projects
4. Final CTA

A project gets its page once its file has `caseStudy`. All three projects have one.

**The three projects:**
| Slug | Title | Category | One-line description |
|---|---|---|---|
| `flowdesk` | Flowdesk | Custom software | Inquiry management system with AI options |
| `payable` | Payable | SaaS | Invoice generator that sends invoices directly to clients with a Stripe payment link attached |
| `brew-and-bean` | Brew & Bean | Website | Coffee business website with an AI chatbot add-on |

All three are **demo projects** with no client names. The pages have no demo label (Ivan's decision).

Visuals: **full color** (a deliberate contrast to the monochrome UI).

### 5.6 404
Minimal: large "404", one line, link back home.

---

## 6. Non-functional requirements

### 6.1 Performance
- Lighthouse **≥ 95** for Performance, Accessibility, Best Practices and SEO on mobile.
- LCP < 2.0s on a mid-range mobile; CLS < 0.05.
- Hero portrait: `loading="eager"`, `fetchpriority="high"`, responsive `widths`, explicit dimensions.
- Self-hosted font with `font-display: swap`; preload only the weights in use.
- Ship zero JS by default; small inline scripts only where needed.

### 6.2 Accessibility (WCAG 2.1 AA)
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, logical heading order.
- Fully keyboard-navigable, with a visible focus style and a skip-to-content link.
- Every form input has a `<label>`; errors are announced (`aria-live`).
- Honor `prefers-reduced-motion`.
- Color-contrast rules are in UI-rules.md §2.2.

### 6.3 Responsiveness
Mobile-first. Test at 375, 768, 1024, 1280 and 1440+ px. No horizontal scroll at any width.

### 6.4 SEO basics (deeper SEO work happens after launch)
- A reusable `<SEO>` component in `<head>` handles a unique `<title>` and `meta description` per page, canonical URL, Open Graph and Twitter card tags, and an OG image.
- `@astrojs/sitemap` (requires `site` in `astro.config.mjs`; the domain is TBD, so use a placeholder until then).
- `public/robots.txt` pointing to the sitemap.
- JSON-LD: `Person` (Ivan Zrno, jobTitle "Web Developer") on Home; `CreativeWork` on case studies.
- Descriptive `alt` text on all images.

### 6.5 Code quality
- TypeScript in `.astro` frontmatter and config.
- Components small and single-purpose; no copy-pasted markup across pages.
- No hard-coded colors or font sizes outside the tokens (see UI-rules.md).
- `astro check` and `astro build` pass with no errors.

---

## 7. Out of scope

- Blog (permanently out)
- Prices or pricing tables
- Stats/metrics in the hero
- Testimonials, client logos, ratings
- A standalone tech-stack section (tech is listed per case study only)
- Analytics or tracking scripts
- Multi-language / i18n
- Any photo of Ivan other than the hero portrait and the home about photo
- CMS (content lives in the repo as Markdown)

---

## 8. Open items and placeholders

Agents must mark placeholder content with a `TODO(ivan):` comment so it's easy to find (`grep -r "TODO(ivan)"`).

| Item | Owner | Blocking milestone |
|---|---|---|
| Services page copy (all 3; the home cards are done) | Ivan | M4 final copy |
| Case study copy (all 3) | Ivan | M7 final copy |
| Case study visuals (full color; the covers are done) | Ivan | M7 final visuals |
| Age and about copy | Ivan | M5 final copy |
| Process steps (if used) | Ivan | M3 / M4 optional |
| Domain | Ivan | M9 (sitemap/canonical) |

---

## 9. Milestones

Each milestone ends with `astro build` passing and a visual check in the browser at mobile and desktop widths.

### M1 — Foundation
- [ ] `src/layouts/BaseLayout.astro`: imports `../styles/global.css`, sets `<html lang="en">`, includes `<SEO>`, skip link, Header, `<main>`, Footer
- [ ] `global.css`: Montserrat import plus the `@theme` tokens exactly as in UI-rules.md §3
- [ ] Install `@fontsource-variable/montserrat`
- [ ] `Header.astro` (desktop and mobile menu), `Footer.astro`
- [ ] `SEO.astro` component
- [ ] `src/config/site.ts`: name, nav items, Calendly URL, email, socials (one source of truth)
- [ ] Move/rename the portrait to `src/assets/images/ivan-zrno-portrait.webp`
- **Done when:** a blank page with the layout renders in Montserrat on `#F8F8F8`, and token classes like `text-primary` and `bg-tertiary` work.

### M2 — Home hero
- [ ] Side rail, headline, supporting line, CTA, scroll-down link, portrait
- [ ] Responsive behavior per UI-rules.md §9
- **Done when:** a side-by-side comparison with the reference at 1440px shows the same composition, and the mobile layout is clean.

### M3 — Home: remaining sections
- [ ] Services overview, about, featured work (from the collection, after M7's schema exists; create the schema early if needed), optional process component, final CTA

### M4 — Services page

### M5 — About page

### M6 — Contact page
- [x] Booking panel connected to Calendly, with validation, success and error states
- [x] Email and LinkedIn as the alternative

### M7 — Case studies
- [ ] `src/content.config.ts` with the `work` collection schema
- [ ] `src/pages/work/[slug].astro` template + section components
- [ ] 3 Markdown entries with placeholder content
- [ ] Next-project navigation

### M8 — Motion pass
- [ ] Subtle defaults (fade-up on scroll, hover transitions) per UI-rules.md §8
- [ ] Optional richer experiments (Astro View Transitions via `<ClientRouter />`, etc.) kept behind a single flag in `site.ts` so they're easy to turn on and off

### M9 — SEO, accessibility and performance pass
- [ ] Sitemap, robots.txt, JSON-LD, OG image
- [ ] Lighthouse ≥ 95 on all pages; keyboard and screen-reader smoke test
- [ ] 404 page

### M10 — Deploy
- [ ] Deploy to Netlify, connect the domain, set `CALENDLY_TOKEN` in Netlify's environment variables

---

## 10. Proposed project structure

```
src/
├── assets/
│   └── images/
│       ├── ivan-zrno-portrait.webp
│       ├── ivan-zrno-working.png
│       └── work/                  # case study visuals (later)
├── components/
│   ├── layout/                    # Header, Footer, FinalCta, MobileMenu, SideRail, SEO
│   ├── ui/                        # Button, ArrowLink, SectionHeading, Container, Input...
│   ├── contact/                   # Booking
│   ├── home/                      # Hero, ServicesOverview, About, FeaturedWork, Process
│   └── work/                      # CaseStudyCards, CaseStudySection
├── config/
│   └── site.ts                    # name, nav, URLs, feature flags
├── content/
│   └── work/                      # flowdesk.md, payable.md, brew-and-bean.md
├── content.config.ts
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro
│   ├── services.astro
│   ├── about.astro
│   ├── contact.astro
│   ├── 404.astro
│   ├── api/booking.ts             # open times and bookings (Calendly)
│   └── work/[slug].astro
└── styles/
    └── global.css
```
