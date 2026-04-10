# ARCHION — AI-Powered Architecture Competition Platform

Archion connects visionary architects with landmark projects through AI-powered competitions. From concept to commission — where great design gets built.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Turbopack)
- **Language:** TypeScript, React 19
- **Styling:** Tailwind CSS 4, Radix UI, Framer Motion, GSAP
- **Database:** SQLite via Prisma 7
- **Scraping:** Cheerio (competition aggregation)
- **Forms:** React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 18+ (or Bun)
- npm / yarn / pnpm / bun

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env

# 3. Push database schema & seed
npm run db:push
npm run db:seed

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:seed` | Seed database with demo data |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:reset` | Reset database and re-seed |

## Project Structure

```
src/
  app/
    (admin)/       Admin dashboard (users, analytics, scraper)
    (client)/      Client dashboard (competitions, commissions)
    (dashboard)/   Architect dashboard (portfolio, submissions)
    (jury)/        Jury dashboard (scoring, calibration)
    api/           API routes
    auth/          Sign in / Sign up
    competitions/  Public competition listing
    news/          News articles
    about/         About page
    pricing/       Pricing plans
    contact/       Contact form
  components/
    sections/      Marketing page sections
    ui/            Reusable UI components (shadcn)
    chat/          Messaging components
  lib/
    auth.tsx       Authentication provider
    db.ts          Prisma database client
    scraper/       Competition scraping engine
prisma/
  schema.prisma    Database schema
  seed.ts          Demo data seeder
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | SQLite connection string | Yes |
| `CRON_SECRET` | Secret for cron endpoint auth | Production |

## Auto-Scraping

Competition data is automatically scraped every 12 hours via `/api/cron/scrape`. Configure sources in the admin dashboard at `/admin/scraper`.

## Demo Accounts

After seeding, these accounts are available:

| Email | Role |
|-------|------|
| `admin@archion.com` | Admin |
| `sarah@archion.com` | Architect |
| `client@archion.com` | Client |
| `jury@archion.com` | Jury |

## Deployment

Deploy to Vercel with one click. Ensure `CRON_SECRET` is set in Vercel Environment Variables for the auto-scraper cron job.

## License

Proprietary — ARCHION 2026
