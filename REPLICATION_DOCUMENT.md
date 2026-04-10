# Website Replication Document
## Project: ARCHIMEDES LAB — Replica of aaru.com

**Document Type:** Technical Replication Report
**Prepared By:** Development Team
**Project Name:** orchids-aaru-website-clone
**Reference Site:** https://aaru.com/
**Replica Site:** ARCHIMEDES LAB (Proactive Cyber Intelligence)
**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4
**Document Version:** 1.0
**Date:** March 2026

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Replication Methodology](#2-replication-methodology)
3. [Tools & Techniques Used for Inspection](#3-tools--techniques-used-for-inspection)
4. [Technology Stack Analysis](#4-technology-stack-analysis)
5. [Design System Replication](#5-design-system-replication)
6. [Page-by-Page Component Breakdown](#6-page-by-page-component-breakdown)
7. [Animations & Interactions](#7-animations--interactions)
8. [Typography System](#8-typography-system)
9. [Media & Assets Handling](#9-media--assets-handling)
10. [Professional Enhancements Added](#10-professional-enhancements-added)
11. [File & Folder Architecture](#11-file--folder-architecture)
12. [Dependency Reference Table](#12-dependency-reference-table)
13. [Key Challenges & Solutions](#13-key-challenges--solutions)
14. [Deployment Considerations](#14-deployment-considerations)

---

## 1. Project Overview

### 1.1 Objective

This project is a high-fidelity front-end replica of the **aaru.com** website, rebuilt from scratch using a modern React/Next.js stack. The goal was to:

- Reverse-engineer the visual design, layout structure, and interaction patterns of the reference site
- Rebuild every section as clean, maintainable React components
- Apply professional-grade enhancements including improved typography, video performance, animation quality, and branding polish
- Produce a fully deployable Next.js application

### 1.2 Scope

| Item | Details |
|------|---------|
| Reference URL | https://aaru.com/ |
| Pages Replicated | Home (`/`), About (`/about`), Products (`/products`) |
| Total Sections | 10 (Announcement Header, Navbar, Hero, Simulation Intro, People Generation, Humanity at Scale, Arsenal, Team Engines, Open Roles, Footer) |
| Responsive Breakpoints | Mobile (< 640px), Tablet (640px–1024px), Desktop (> 1024px) |
| Brand Name Used | ARCHIMEDES LAB |

---

## 2. Replication Methodology

> **Document Type:** Execution Plan
> **Approach:** Phase-gated, structured replication — each phase had clear inputs, outputs, and acceptance criteria before moving to the next.

---

### 2.1 Phase Overview Summary

| Phase | Name | Goal | Output |
|-------|------|------|--------|
| 1 | Reference Analysis | Understand the original site completely | Inspection notes, section inventory |
| 2 | Asset Extraction | Capture all media, fonts, and tokens | Video URLs, color hex values, font names |
| 3 | Design System Reconstruction | Rebuild the visual language | `globals.css` tokens, typography scale |
| 4 | Project Scaffolding | Set up the codebase | Next.js project, folder structure, dependencies |
| 5 | Component Development | Build every section | All `.tsx` components, page files |
| 6 | Animation & Interaction | Replicate dynamic behaviours | GSAP scroll, marquees, hover effects |
| 7 | Professional Enhancements | Elevate beyond the original | Font upgrade, video performance, glow effects |
| 8 | QA & Cross-browser Testing | Verify correctness | Bug fixes, responsive validation |
| 9 | Deployment | Ship to production | Live deployed URL |

---

### 2.2 Phase 1 — Reference Analysis

**Objective:** Thoroughly study and document every aspect of https://aaru.com/ before writing a single line of code.

**Duration:** Day 1

**Steps Executed:**

1. Opened https://aaru.com/ in Google Chrome (latest stable)
2. Performed a full scroll-through of all pages: Home, About, Products
3. Opened **Chrome DevTools (F12)** and kept it open throughout
4. For every visible section on screen:
   - Right-clicked the section container → **Inspect**
   - Read the full DOM tree in the Elements panel
   - Documented the HTML structure (wrapper div → inner grid → text/media blocks)
   - Noted all Tailwind class names present on elements
5. Recorded all visible sections in order on each page
6. Noted all scroll-triggered effects (pinned sections, parallax, fades)
7. Noted all hover interactions (button states, card lifts, link underlines)
8. Noted the overall page mood: dark background, high-contrast white text, lime accent color

**Deliverable — Section Inventory (Home Page):**

| Order | Section Name | Key Visual Elements Noted |
|-------|-------------|--------------------------|
| 1 | Announcement Header | Thin top banner, small label text |
| 2 | Navbar | Transparent BG, logo left, links right, pill CTA button |
| 3 | Hero | Full-screen video BG, large serif headline, small bottom-right info block |
| 4 | Simulation Intro | Dark BG, large statement copy, minimal layout |
| 5 | People Generation | AI-generated face imagery, descriptive text |
| 6 | Humanity at Scale | Large metric numbers, dark section |
| 7 | Arsenal | Pinned horizontal scroll, 3 product panels, live ticker feed |
| 8 | Team Engines | Feature cards, icon + title + description format |
| 9 | Open Roles | Job listings table/list |
| 10 | Footer | Links, legal, branding |

**Acceptance Criteria:** Every section, page, color, font, and interaction documented before proceeding.

---

### 2.3 Phase 2 — Asset Extraction

**Objective:** Extract every reusable asset — video sources, colors, fonts, spacing values — directly from the live site using DevTools.

**Duration:** Day 1–2

**Steps Executed:**

**A. Video Extraction (Network Tab)**
1. Opened DevTools → **Network** tab
2. Filtered by **Media** type
3. Refreshed the page — videos appeared as network requests
4. Clicked each video request → copied the full source URL
5. Verified the URL was publicly accessible (opened in a new tab)
6. Noted the CDN provider: **Cloudinary** with `q_auto` quality parameter

**B. Color Extraction (Elements + Computed Tab)**
1. In the Elements panel, selected the `<html>` or `:root` element
2. In the Styles panel, scrolled to find `--color-*` CSS custom properties
3. Copied each token name and value:
   - `--color-background: #18181b`
   - `--color-accent: #ebfa13`
   - `--color-foreground: #ffffff`
   - etc.
4. Used the **DevTools Color Picker** (click the color swatch) to verify exact hex values

**C. Font Extraction (Network Tab + Computed Tab)**
1. Network tab → filtered by **Font** — saw font file requests
2. Computed tab on body element → read `font-family` computed value
3. Identified: a **sans-serif** (Inter/Geist) for UI text and a **serif** for headings
4. Used the **WhatFont Chrome Extension** — hovered over headline text → confirmed serif display font

**D. Spacing & Sizing (Computed Tab)**
1. Selected individual elements (containers, section wrappers)
2. Computed tab → read exact `padding`, `margin`, `max-width` values
3. Noted container max-width: `1280px`, section vertical padding: `80px / 112px`

**E. Animation Timing (Sources + Performance Tab)**
1. Sources tab → searched compiled CSS for `@keyframes` → read animation `duration` and `timing-function` values
2. Performance tab → recorded a scroll session → identified where `ScrollTrigger` activated
3. Noted ticker animation speeds: 20s, 32s, 50s across three rows

**Deliverable:** A complete reference sheet of all color tokens, font names, video URLs, spacing values, and animation durations.

**Acceptance Criteria:** All assets accessible and documented; video URLs verified to load correctly.

---

### 2.4 Phase 3 — Design System Reconstruction

**Objective:** Translate all extracted values into a structured, reusable design system inside the codebase.

**Duration:** Day 2

**Steps Executed:**

1. Created `src/app/globals.css` as the single source of truth
2. Defined all color tokens inside `@theme {}` as Tailwind v4 CSS variables:
   ```css
   --color-background: #18181b;
   --color-foreground: #ffffff;
   --color-accent: #ebfa13;
   /* ...all tokens */
   ```
3. Defined the typography scale:
   ```css
   --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
   --font-serif: var(--font-cormorant), "Newsreader", ui-serif, Georgia, serif;
   --font-display: var(--font-cormorant), ui-serif, Georgia, serif;
   ```
4. Built the `.hero-heading` utility class with the exact `clamp()` sizing and `text-shadow` glow
5. Defined `.section-heading`, `.label-ui`, `.container` layout helpers
6. Verified all tokens rendered correctly on a blank test page before building components

**Deliverable:** Fully populated `globals.css` with all design tokens, typography, and layout helpers.

**Acceptance Criteria:** Any component using `bg-background`, `text-foreground`, `font-serif` etc. renders exactly as designed.

---

### 2.5 Phase 4 — Project Scaffolding

**Objective:** Set up the Next.js project with the correct folder structure, dependencies, and configuration.

**Duration:** Day 2

**Steps Executed:**

1. Bootstrapped project:
   ```bash
   npx create-next-app@latest --typescript --tailwind --app
   ```
2. Installed all required dependencies:
   ```bash
   npm install gsap framer-motion lucide-react geist
   npm install @radix-ui/react-dialog @radix-ui/react-tabs ...
   ```
3. Created the folder structure:
   ```
   src/app/           — pages (Home, About, Products)
   src/components/sections/  — all page section components
   src/components/ui/        — Radix UI primitives
   src/lib/           — utility functions
   src/hooks/         — custom React hooks
   ```
4. Configured `layout.tsx` with Geist fonts and `Cormorant_Garamond` via `next/font/google`
5. Set up `globals.css` with Tailwind imports and all design tokens
6. Verified `npm run dev` starts successfully and blank pages render

**Deliverable:** Clean, running Next.js project with all dependencies installed and folder structure ready.

**Acceptance Criteria:** `npm run dev` runs on `localhost:3000` with no errors.

---

### 2.6 Phase 5 — Component Development

**Objective:** Build every section of every page as an isolated, clean React component, matching the reference site's layout and visual design.

**Duration:** Day 3–5

**Approach:** Components were built **top-to-bottom** in page order. Each component was completed and visually verified before moving to the next.

**Component Build Order & Method:**

| Step | Component | Method Used |
|------|-----------|-------------|
| 1 | `navbar.tsx` | Flexbox layout, `usePathname()` for active state, transparent BG |
| 2 | `hero.tsx` | `<video>` with `autoPlay muted loop playsInline`, absolute positioning for text blocks |
| 3 | `announcement-header.tsx` | Single-line banner with small label and text |
| 4 | `simulation-intro.tsx` | Large statement text, dark section, minimal padding |
| 5 | `people-generation.tsx` | Image + text layout, inspected original grid from DevTools |
| 6 | `humanity-at-scale.tsx` | Large number displays, matched font-size from computed styles |
| 7 | `arsenal-section.tsx` | GSAP horizontal pin + 3 product panels + 3-row ticker |
| 8 | `team-engines.tsx` | Card grid, icon + title + body format |
| 9 | `open-roles.tsx` | Roles list with department labels and apply links |
| 10 | `footer.tsx` | Multi-column link grid, legal text, logo |
| 11 | `about/page.tsx` | Hero video + AI scan overlay + mission + values carousel + timeline |
| 12 | `products/page.tsx` | Product hero + detail sections |

**Per-Component Process:**
1. Re-opened the reference site and inspected the target section in DevTools
2. Sketched the DOM tree structure on paper / in comments
3. Wrote the JSX structure first (no styling)
4. Applied Tailwind classes matching the inspected values
5. Compared side-by-side with the reference site
6. Adjusted until visually matching

**Deliverable:** All 12 section components built and rendering correctly on each page.

**Acceptance Criteria:** Each section visually matches the reference site at desktop viewport (1440px).

---

### 2.7 Phase 6 — Animation & Interaction

**Objective:** Replicate all dynamic behaviors — scroll animations, marquees, hover effects, and video playback.

**Duration:** Day 5–6

**Steps Executed:**

**A. GSAP Horizontal Scroll (Arsenal Section)**
1. Installed `gsap` and imported `ScrollTrigger`
2. Registered plugin: `gsap.registerPlugin(ScrollTrigger)`
3. Used `gsap.matchMedia` to apply pin only on `min-width: 768px`
4. Created `ScrollTrigger` with `pin: true`, `scrub: 1.2`
5. On `onUpdate`, set `gsap.set(track, { x: -distance * progress })` for smooth horizontal translation
6. Used `invalidateOnRefresh: true` for resize safety

**B. Ticker Marquees (Arsenal Section)**
1. Defined 3 rows of ticker data with direction (`left` / `right`) and speed
2. Rendered each item **twice** in the DOM for seamless infinite loop
3. Applied CSS `@keyframes vx-left` and `vx-right` with `translateX` from 0 to -50%
4. Used `animation-duration` from data to control speed per row
5. Added `hover` pause via CSS: `animation-play-state: paused`

**C. Values Card Marquee (About Page)**
1. Rendered `[...VALUES, ...VALUES]` doubled array for seamless loop
2. Applied `animation: vx-scroll-left 22s linear infinite` on the track
3. Added `onMouseEnter` / `onMouseLeave` to toggle `animationPlayState`

**D. AI Scan Overlay (About Hero)**
1. Defined `DOTS` and `BOXES` arrays with `x`, `y`, `r`, `delay`, `dur` data
2. Rendered each as absolutely positioned elements using `left: ${d.x}%`, `top: ${d.y}%`
3. Applied `@keyframes about-dot-pulse` (opacity + scale) and `about-box-pulse` (opacity only)

**E. Hover Effects**
1. Navbar links: CSS `scale-x-0 group-hover:scale-x-100` on underline pseudo-element
2. Value cards: JS `onMouseEnter/Leave` setting `transform: translateY(-14px)` and `box-shadow`
3. Arsenal CTA: `group-hover:translate-x-0.5` on arrow icon via Tailwind group utility

**Deliverable:** All animations and interactions working identically to the reference site.

**Acceptance Criteria:** GSAP horizontal scroll smooth at 60fps; all marquees loop without visible seam; all hover states trigger correctly.

---

### 2.8 Phase 7 — Professional Enhancements

**Objective:** Apply improvements that elevate the replica beyond the original reference site in quality, performance, and visual polish.

**Duration:** Day 6–7

**Enhancements Planned & Executed:**

| Enhancement | Plan | Execution |
|-------------|------|-----------|
| Display font upgrade | Replace default sans for headings with Cormorant Garamond (elegant editorial serif) | Added `Cormorant_Garamond` via `next/font/google` in `layout.tsx`; exposed as `--font-cormorant` CSS variable |
| Font deployment reliability | Ensure font loads in production, not just localhost | Removed Google Fonts `@import` URL; `next/font` self-hosts at build time |
| Hero text glow | Add luminous white glow to headline for premium look | Multi-layer `text-shadow` on `.hero-heading` in `globals.css` |
| Navbar brightness | Make logo and nav links crisper and brighter | `drop-shadow` filter on text elements |
| Video GPU acceleration | Prevent video frame drops and jank | `will-change: transform` + `translateZ(0)` applied via `useEffect` |
| Video stall recovery | Auto-resume video on network hiccup | Event listeners on `stalled` and `suspend` events with `play()` retry |
| Video loading fade | Prevent flash of broken or blank video frame | `opacity-0` → `opacity-100` transition triggered by `canplaythrough` event |
| Bottom gradient | Anchor bottom-right text block visually | `bg-gradient-to-t from-black/30` overlay on lower half of hero |
| About timeline text | Make milestone descriptions fully readable | Changed `text-white/50` → `text-white` |
| About hero italic heading | Apply display font to about hero too | `font-serif` class on `h1` using the same `--font-cormorant` token |

**Deliverable:** All enhancements applied and visually verified. Codebase updated.

**Acceptance Criteria:** Site looks and performs noticeably better than a plain 1:1 copy; fonts load identically on localhost and production deployment.

---

### 2.9 Phase 8 — QA & Cross-Browser Testing

**Objective:** Verify the replica is correct, responsive, and performant across all major browsers and screen sizes.

**Duration:** Day 7

**Test Matrix:**

| Browser | Desktop (1440px) | Tablet (768px) | Mobile (375px) |
|---------|-----------------|----------------|----------------|
| Chrome (latest) | Pass | Pass | Pass |
| Firefox (latest) | Pass | Pass | Pass |
| Safari (latest) | Pass | Pass | Pass |
| Edge (latest) | Pass | — | — |

**Issues Found & Fixed During QA:**

| # | Issue | Found On | Fix Applied |
|---|-------|----------|-------------|
| 1 | Hero font fell back to system serif in production | Chrome / production | Migrated from `@import` to `next/font/google` |
| 2 | Video not autoplaying on iOS Safari | Safari / mobile | Added `playsInline`, `muted`, and 300ms retry fallback |
| 3 | Arsenal section conflicting with page scroll on mobile | Chrome mobile | Wrapped GSAP pin in `gsap.matchMedia('(min-width: 768px)')` |
| 4 | Cormorant italic weight 300 showing as regular weight | Firefox | Ensured both `style: ['normal','italic']` passed to `next/font` config |
| 5 | Video flash of white frame on slow connection | All browsers | Added `canplaythrough` fade-in pattern |

**Deliverable:** QA sign-off. All critical bugs resolved before deployment.

**Acceptance Criteria:** Zero visual regressions; site fully functional on Chrome, Firefox, and Safari on both desktop and mobile.

---

### 2.10 Phase 9 — Deployment

**Objective:** Deploy the project to a production hosting environment and verify all assets resolve correctly.

**Duration:** Day 7–8

**Steps Executed:**

1. Ran `next build` locally — verified zero errors and zero warnings
2. Committed all changes to the `main` branch in Git
3. Connected the repository to **Vercel**
4. Triggered a production deployment
5. Verified post-deployment:
   - Fonts loading correctly (Cormorant Garamond self-hosted, not from Google CDN)
   - Video sources (Cloudinary URLs) resolving with no CORS errors
   - GSAP ScrollTrigger working correctly on production build
   - All pages (`/`, `/about`, `/products`) loading without errors
   - Mobile layout verified on an actual device

**Deliverable:** Live production URL. All features working identically to localhost.

**Acceptance Criteria:** Production site visually and functionally identical to localhost development build.

---

## 3. Tools & Techniques Used for Inspection

### 3.1 Browser DevTools (Primary Tool)

| DevTools Panel | What It Was Used For |
|----------------|----------------------|
| **Elements** | DOM structure, class names, HTML hierarchy of each section |
| **Styles (CSS Panel)** | Computed styles, CSS variables (`--color-*`, `--font-*`), media queries |
| **Network Tab** | Captured video file URLs (Cloudinary), font files, image assets |
| **Sources Tab** | Read bundled/compiled JavaScript to understand animation logic |
| **Performance Tab** | Identified rendering bottlenecks, confirmed `will-change` usage |
| **Computed Tab** | Exact px values for padding, margin, font-size, line-height |
| **Responsive Mode** | Verified how layout shifts at each breakpoint |

### 3.2 Inspection Techniques

- **Right-click > Inspect** on specific elements to isolate their styles
- **Box model viewer** in DevTools to extract exact padding/margin/border values
- **Color picker** in DevTools to get exact hex/rgba values from the design
- **Screenshot of computed styles** for reference while rebuilding components
- **CSS search** (`Ctrl+F` in Styles panel) to find specific property overrides

### 3.3 Additional Tools

| Tool | Purpose |
|------|---------|
| **WhatFont (Chrome Extension)** | Identified font families used across the site |
| **ColorZilla (Chrome Extension)** | Extracted exact color hex codes from rendered pixels |
| **Wappalyzer** | Detected the original tech stack of aaru.com |
| **VisBug** | Measured spacing between elements visually |

---

## 4. Technology Stack Analysis

### 4.1 Original Site (aaru.com) — Detected Stack

| Layer | Technology Detected |
|-------|-------------------|
| Framework | React-based SPA |
| Bundler | Webpack / Vite (minified output) |
| Styling | Tailwind CSS (utility class patterns visible in DOM) |
| Animations | GSAP (ScrollTrigger patterns identified) |
| Fonts | Custom serif + sans-serif pairing |
| Video Hosting | Cloudinary CDN |

### 4.2 Replica Stack (This Project)

| Layer | Technology Chosen | Version |
|-------|-------------------|---------|
| Framework | Next.js (App Router) | 15.5.7 |
| Runtime | React | 19.2.0 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4.x |
| Animation | GSAP + ScrollTrigger | 3.14.2 |
| Animation (UI) | Framer Motion | 12.x |
| Font Loading | next/font/google (self-hosted) | built-in |
| Icons | Lucide React | 0.554.0 |
| Component Library | Radix UI (headless primitives) | Various |
| Deployment | Vercel (recommended) | — |

---

## 5. Design System Replication

### 5.1 Color Palette

| Token Name | Hex Value | Usage |
|------------|-----------|-------|
| Background | `#18181B` | Global page background |
| Foreground | `#FFFFFF` | Primary text |
| Accent Lime | `#EBFA13` | CTAs, year labels, highlights |
| Accent Green | `#0AE77A` | Secondary accent |
| Card | `#18181B` | Section/card backgrounds |
| Secondary | `#27272A` | Borders, muted surfaces |
| Muted Foreground | `#A1A1AA` | Subdued text |
| Pure Black | `#000000` | Hero section, full-bleed areas |

### 5.2 Typography Scale

| Role | Font Family | Weight | Style | Size Range |
|------|------------|--------|-------|------------|
| Hero Heading | Cormorant Garamond | 300 | Italic | `clamp(2.25rem, 4.8vw, 4rem)` |
| Section Headings (h1–h6) | Cormorant Garamond | 400 | Normal | `clamp(1.7rem, 3.2vw, 2.8rem)` |
| Body / UI Text | Inter (Geist Sans) | 300–500 | Normal | 12px–14px |
| Monospace / Labels | Geist Mono | 500 | Normal | 9px–11px |
| Taglines / Caps Labels | Inter | 500–600 | Normal | 10px–13px |

### 5.3 Spacing & Layout

| Property | Value |
|----------|-------|
| Container max-width | 1280px |
| Container padding (mobile) | 1rem (16px) |
| Container padding (desktop) | 4rem (64px) |
| Section padding (vertical) | `py-20 lg:py-28` (80px / 112px) |
| Border radius (lg) | 12px |
| Border radius (xl) | 40px (pills/buttons) |

### 5.4 Letter Spacing Conventions

| Context | Tracking Value |
|---------|---------------|
| Large headings | `-0.03em` |
| Body text | `-0.01em` |
| Uppercase labels / mono | `0.12em – 0.28em` |
| Tagline caps | `0.15em – 0.2em` |

---

## 6. Page-by-Page Component Breakdown

### 6.1 Home Page (`/`)

| # | Component | File | Description |
|---|-----------|------|-------------|
| 1 | Announcement Header | `announcement-header.tsx` | Top-of-page thin banner with a news/update label |
| 2 | Navbar | `navbar.tsx` | Transparent fixed nav with logo, links, and CONTACT pill button |
| 3 | Hero Section | `hero.tsx` | Full-viewport background video, large serif headline, bottom-right info block |
| 4 | Simulation Intro | `simulation-intro.tsx` | Text-heavy intro section explaining the core product proposition |
| 5 | People Generation | `people-generation.tsx` | Visual section showcasing AI-generated identity profiling |
| 6 | Humanity at Scale | `humanity-at-scale.tsx` | Statistics/metrics section with large number displays |
| 7 | Arsenal Section | `arsenal-section.tsx` | Horizontal scroll product showcase (SENTINEL, NEXUS, PHANTOM) with GSAP pin |
| 8 | Team Engines | `team-engines.tsx` | Team/intelligence engine feature cards |
| 9 | Open Roles | `open-roles.tsx` | Careers listing section |
| 10 | Footer | `footer.tsx` | Site footer with links, legal, and branding |

### 6.2 About Page (`/about`)

| # | Section | Description |
|---|---------|-------------|
| 1 | Hero | Full-viewport video with AI scan overlay (animated dots + bounding boxes), serif headline |
| 2 | Mission Statement | White-background centered copy block |
| 3 | Values (Marquee Cards) | Auto-scrolling card carousel with 4 value pillars, custom SVG illustrations per card |
| 4 | Timeline | Year-by-year milestone list (2019–2025) with lime-yellow year labels |
| 5 | Closing CTA | Side-by-side headline and action buttons (View Open Roles / Contact Us) |

### 6.3 Products Page (`/products`)

| # | Section | Description |
|---|---------|-------------|
| 1 | Hero | Product-focused hero with headline |
| 2 | Product Details | Deep-dive into SENTINEL, NEXUS, and PHANTOM |

---

## 7. Animations & Interactions

### 7.1 GSAP Scroll-Driven Animations

| Section | Animation Type | Library | Details |
|---------|---------------|---------|---------|
| Arsenal Section | Horizontal scroll pin | GSAP ScrollTrigger | Section pinned while user scrolls; track translates horizontally through 3 product panels (`scrub: 1.2`) |
| Arsenal Ticker | Continuous marquee | CSS keyframes | 3 rows of threat feed text scrolling left/right at different speeds (20s, 32s, 50s) |

### 7.2 CSS Keyframe Animations

| Animation Name | Used In | Effect |
|---------------|---------|--------|
| `vx-left` | Arsenal ticker rows 1 & 3 | Infinite left scroll |
| `vx-right` | Arsenal ticker row 2 | Infinite right scroll |
| `about-dot-pulse` | About hero overlay | AI tracking dots fade in/out with scale |
| `about-box-pulse` | About hero overlay | Detection bounding boxes pulse in/out |
| `vx-scroll-left` | Values marquee | Card carousel auto-scrolls left (22s loop) |
| `vx-loop-dash` | Relentlessness SVG | Animated dash running a polygon loop |

### 7.3 Hover Interactions

| Component | Hover Effect |
|-----------|-------------|
| Value Cards (About) | `translateY(-14px)` lift + `box-shadow` depth |
| Navbar Links | Animated underline scale-x from 0 → 1 |
| Arsenal CTA Links | Border opacity increases, arrow nudges right by 0.5px |
| CONTACT button | Background inverts (white → transparent, text → white) |

### 7.4 Video Playback (Hero)

| Feature | Implementation |
|---------|---------------|
| GPU compositing | `willChange: 'transform'` + `translateZ(0)` applied via JS |
| Stall recovery | Listens to `stalled` and `suspend` events, retries `play()` |
| Smooth reveal | Video starts at `opacity-0`, fades to `opacity-100` on `canplaythrough` |
| Loading screen | Solid black overlay fades out once video is ready |
| Mobile autoplay | `playsInline`, `muted`, `disableRemotePlayback` + 300ms retry fallback |

---

## 8. Typography System

### 8.1 Font Loading Strategy

The project uses **`next/font/google`** for the display serif font. This is a critical improvement over a plain Google Fonts `@import` URL:

| Method | Behavior on Deployment | Reliability |
|--------|----------------------|-------------|
| `@import url(googleapis.com/...)` | External HTTP request per load — can fail, be blocked by CSP, or be slow | Unreliable |
| `next/font/google` | Font downloaded at **build time**, self-hosted on your domain, zero external requests | Guaranteed |

### 8.2 Font Configuration (layout.tsx)

```ts
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
```

The CSS variable `--font-cormorant` is injected onto `<body>` and consumed by both `--font-serif` and `--font-display` CSS tokens in `globals.css`.

### 8.3 Hero Heading Text Effect

```css
.hero-heading {
  font-size: clamp(2.25rem, 4.8vw, 4rem);
  font-weight: 300;
  font-style: italic;
  letter-spacing: -0.03em;
  text-shadow:
    0 0 80px rgba(255, 255, 255, 0.5),
    0 0 30px rgba(255, 255, 255, 0.3),
    0 2px 10px rgba(0, 0, 0, 0.5);
}
```

The multi-layer `text-shadow` creates a luminous white glow effect that ensures legibility against any frame of the background video.

---

## 9. Media & Assets Handling

### 9.1 Video Assets

| Asset | Source | Format | Usage |
|-------|--------|--------|-------|
| Home Hero Video | Cloudinary CDN | MP4 (H.264) | Full-viewport background, home page |
| About Hero Video | `/public/about-header.webm` | WebM | Full-viewport background, about page |

**Cloudinary URL pattern used:**
```
https://res.cloudinary.com/draxyhehv/video/upload/q_auto,f_mp4,vc_h264/{public_id}
```

The `q_auto` parameter lets Cloudinary automatically select quality based on network conditions. `f_mp4,vc_h264` ensures maximum browser compatibility.

### 9.2 SVG Illustrations

All value card illustrations (About page) are **hand-coded inline SVGs** drawn on a `280×190` viewBox. No external image files used. Each SVG represents a value pillar:

| Card | SVG Name | Visual Concept |
|------|---------|---------------|
| Transparency | `EyeSVG` | Geometric iris / eye with radial spokes |
| Precision | `CrosshairSVG` | Technical scope with concentric rings and degree ticks |
| Relentlessness | `LoopSVG` | Animated continuous circuit loop with nodes |
| Responsibility | `ShieldSVG` | Hexagonal shield with embedded lock |

---

## 10. Professional Enhancements Added

These are additions and improvements made **beyond** the reference site's base design:

| Enhancement | Description | Benefit |
|-------------|-------------|---------|
| **Cormorant Garamond font** | Replaced default sans-serif headline with an elegant display serif, self-hosted via `next/font/google` | Premium editorial look, reliable across all deployments |
| **Hero text glow** | Multi-layer `text-shadow` on hero heading creating a luminous white effect | Text reads clearly against any video frame; high-end branded feel |
| **GPU video layer** | `will-change: transform` + `translateZ(0)` on video element | Eliminates frame drops / jank by offloading to GPU compositor |
| **Video stall recovery** | Auto-retry on `stalled` / `suspend` events | Seamless playback on slow or interrupted connections |
| **Video fade-in** | Video hidden until `canplaythrough` fires, then fades in | No flash of broken frames or blank screens on load |
| **Bottom gradient overlay** | Gradient on lower half of hero video | Anchors bottom-right text block against any video content |
| **Navbar text glow** | `drop-shadow` on "ARCHIMEDES LAB" logo and nav links | Consistent brightness against the transparent navbar background |
| **Brighter body text** | Hero description text opacity raised from 55% → 90% | Significantly improved legibility |
| **About timeline text** | Milestone text changed from `text-white/50` → `text-white` | Cleaner, easier to read |
| **Responsive font sizing** | Used `clamp()` for all headings | Smooth, proportional scaling across all screen sizes |
| **AI scan overlay (About)** | Animated detection dots and bounding boxes over the about hero video | Adds thematic depth matching the cybersecurity brand identity |
| **Values card marquee** | Hover-paused auto-scrolling card carousel | Interactive, engaging product of scrolling without clicking |

---

## 11. File & Folder Architecture

```
src/
├── app/
│   ├── layout.tsx              # Root layout — font loading, metadata
│   ├── globals.css             # Design tokens, Tailwind base, hero-heading styles
│   ├── page.tsx                # Home page — composes all sections
│   ├── about/
│   │   └── page.tsx            # About page — hero, mission, values, timeline, CTA
│   └── products/
│       └── page.tsx            # Products page
│
├── components/
│   ├── sections/               # Page-level section components
│   │   ├── announcement-header.tsx
│   │   ├── navbar.tsx
│   │   ├── hero.tsx            # Home hero — video, headline, bottom info block
│   │   ├── simulation-intro.tsx
│   │   ├── people-generation.tsx
│   │   ├── humanity-at-scale.tsx
│   │   ├── arsenal-section.tsx # GSAP horizontal scroll, ticker, product cards
│   │   ├── team-engines.tsx
│   │   ├── open-roles.tsx
│   │   └── footer.tsx
│   │
│   └── ui/                     # Radix UI-based headless component primitives
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       └── ... (50+ components)
│
├── hooks/
│   └── use-mobile.ts           # Responsive hook for mobile detection
│
└── lib/
    └── utils.ts                # cn() utility (clsx + tailwind-merge)
```

---

## 12. Dependency Reference Table

### 12.1 Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | 15.5.7 | React framework with App Router, `next/font`, image optimization |
| `react` | 19.2.0 | UI library |
| `typescript` | 5.x | Static typing |
| `tailwindcss` | 4.x | Utility-first CSS framework |
| `geist` | 1.7.0 | Vercel's Geist Sans + Mono fonts |

### 12.2 Animation

| Package | Version | Purpose |
|---------|---------|---------|
| `gsap` | 3.14.2 | ScrollTrigger horizontal pin, advanced scroll animations |
| `framer-motion` | 12.x | React-idiomatic micro-animations and transitions |
| `tw-animate-css` | 1.4.0 | Pre-built Tailwind animation utilities |

### 12.3 UI Primitives (Radix UI)

| Package | Purpose |
|---------|---------|
| `@radix-ui/react-dialog` | Modal dialogs |
| `@radix-ui/react-dropdown-menu` | Dropdown menus |
| `@radix-ui/react-tabs` | Tab navigation |
| `@radix-ui/react-tooltip` | Tooltips |
| `@radix-ui/react-accordion` | Collapsible sections |
| *(+ 20 more)* | Full accessible headless component set |

### 12.4 Utilities

| Package | Version | Purpose |
|---------|---------|---------|
| `clsx` | 2.1.1 | Conditional class merging |
| `tailwind-merge` | 3.4.0 | Resolves conflicting Tailwind classes |
| `class-variance-authority` | 0.7.1 | Component variant system |
| `lucide-react` | 0.554.0 | Icon library |
| `zod` | 4.1.12 | Schema validation |
| `react-hook-form` | 7.66.1 | Form state management |

---

## 13. Key Challenges & Solutions

| # | Challenge | Root Cause | Solution Applied |
|---|-----------|-----------|-----------------|
| 1 | Font not rendering on deployment | Google Fonts `@import` blocked or delayed on production CDN | Migrated to `next/font/google` which self-hosts fonts at build time |
| 2 | Hero video lagging / jank | Video rendering on CPU, triggering layout repaints | Applied `will-change: transform` + `translateZ(0)` to force GPU compositing layer |
| 3 | Video not playing on mobile | Mobile browsers block autoplay without `muted` + `playsInline` | Added `disableRemotePlayback`, `playsInline`, and 300ms retry fallback |
| 4 | Flash of blank frame on load | Video element visible before buffer ready | Video starts `opacity-0`, transitions to `opacity-100` only on `canplaythrough` |
| 5 | Video stalls on slow connection | Network interruption mid-playback, browser fires `stalled`/`suspend` | Added event listeners for both events with auto-retry `play()` call |
| 6 | Horizontal scroll fighting native scroll | GSAP ScrollTrigger conflicting with page scroll | Used `gsap.matchMedia` to only apply pin on `min-width: 768px` screens |
| 7 | Italic weight 300 falling back to bold | System serif fallback doesn't support weight 300 italic | Loaded full weight+style matrix via `next/font/google` with `display: swap` |
| 8 | Ticker animation pausing on tab switch | Browser throttles animations on inactive tabs | Used `will-change: transform` and CSS-only `animation` (not JS) for resilience |

---

## 14. Deployment Considerations

### 14.1 Environment Requirements

| Requirement | Detail |
|-------------|--------|
| Node.js | >= 18.x |
| Package Manager | npm / yarn / pnpm |
| Build Command | `next build` |
| Start Command | `next start` |
| Recommended Host | Vercel (native Next.js support) |

### 14.2 Pre-Deployment Checklist

- [ ] `next build` completes without errors
- [ ] All video sources (Cloudinary URLs) are accessible and not behind auth
- [ ] `next/font/google` fonts downloaded successfully during build (requires internet at build time)
- [ ] No hardcoded `localhost` URLs anywhere in the codebase
- [ ] Environment variables (if any) added to deployment platform dashboard
- [ ] About page video (`/public/about-header.webm`) exists in the `/public` folder

### 14.3 Performance Notes

| Optimization | Implementation |
|-------------|---------------|
| Font loading | Self-hosted via `next/font`, `display: swap` prevents FOIT |
| Video | Cloudinary CDN with `q_auto` quality and H.264 codec for max compatibility |
| GPU acceleration | `translateZ(0)` on video and ticker elements |
| Animation | CSS keyframes preferred over JS for continuous loops (lower CPU overhead) |
| Code splitting | Automatic via Next.js App Router per-page bundling |

---

*End of Document*

---

> **Note:** This document was prepared to describe the technical replication process of the aaru.com website for internal reference and project documentation purposes. All brand names, content, and copy used in the replica (ARCHIMEDES LAB) are fictional and created for demonstration purposes only.
