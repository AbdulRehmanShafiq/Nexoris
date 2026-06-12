# NEXORIS

A dark, animated marketing website for a digital studio — built with **React 19 + TypeScript + Vite**, **Tailwind CSS**, **GSAP/Lenis** animations, and a **Hono + tRPC + Drizzle (MySQL)** backend with Kimi OAuth.

Pages: Home, Services, Portfolio, About, Blog, Blog post, Contact, Login, and an Admin dashboard.

---

## Live site

The site deploys automatically to **GitHub Pages** via GitHub Actions
(`.github/workflows/deploy.yml`) on every push to `main` or
`claude/website-deployment-setup-a4amcu`.

Once the first deployment finishes, the site is available at:

```
https://abdulrehmanshafiq.github.io/nexoris/
```

### Static vs. full-stack

The Pages deployment is **static** (frontend only). To keep it looking complete
without a running API, the Services, Portfolio, Testimonials, and Blog sections
fall back to built-in demo content (mirrors `db/seed.ts`). When the backend is
deployed and returns data, that live data takes over automatically.

Features that **require the backend** (and therefore don't work on the static
Pages build): the contact form persisting leads, the `/login` Kimi OAuth flow,
and the `/admin` dashboard. The contact form degrades gracefully to an
"email us directly" fallback.

---

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build

```bash
npm run build:web    # frontend only -> dist/public  (used by GitHub Pages)
npm run build        # frontend + bundled Hono server -> dist/
npm start            # run the production server (needs env + database)
```

`PAGES_BASE` controls the base path at build time (CI sets it to `/nexoris/`).
It defaults to `/` for local builds and root/custom-domain hosting.

---

## Deploying the full backend (optional)

To run the dynamic features you need a Node host plus a MySQL database and Kimi
OAuth credentials. Copy `.env.example` to `.env` and fill in:

| Variable | Purpose |
| --- | --- |
| `APP_ID`, `APP_SECRET` | Application ID / JWT signing secret |
| `DATABASE_URL` | MySQL connection string |
| `VITE_KIMI_AUTH_URL`, `VITE_APP_ID` | Kimi OAuth (browser) |
| `KIMI_AUTH_URL`, `KIMI_OPEN_URL` | Kimi OAuth (server) |
| `OWNER_UNION_ID` | First-login admin user |

Then:

```bash
npm run db:push      # create tables
npx tsx db/seed.ts   # (optional) load demo content
npm run build && npm start
```

Good hosts for the full stack: Render, Railway, Fly.io, or any Node + MySQL
provider.
