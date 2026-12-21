# Dagmawit Moges — Portfolio

Personal portfolio site built with React, TypeScript, Vite and Tailwind CSS.
Live at **https://dagmawit.pro.et** (deployed on Vercel from the `main` branch).

## Run it locally with Docker

You only need [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed.

**Development mode (live reload)**: edit a file and the browser updates by itself.

```bash
docker compose up --build dev
```

Open http://localhost:5173. The first start takes a minute while it installs packages.

**Production mode**: the same optimized files Vercel serves, behind nginx.

```bash
docker compose up --build web
```

Open http://localhost:8080.

Stop either one with `Ctrl+C`, or run `docker compose down`.

## Run it without Docker

Requires Node.js 20+.

```bash
npm install
npm run dev
```

## Where to change things

| What | File |
|---|---|
| Email, phone, LinkedIn, GitHub, Fiverr, photo | `src/data/profile.ts` |
| All text: about, skills, experience, projects, vision posts | `src/data/content.ts` |
| Colour combinations (8 palettes) and which one visitors see (`DEFAULT_PALETTE`) | `src/data/palettes.ts` |
| Fonts | `tailwind.config.js` |
| Pages, menu order and tab titles | `src/data/nav.ts` (pages themselves: `src/pages/`) |
| Projects shown on the home page | `FEATURED` in `src/components/Work.tsx` |
| Link preview text | `index.html` |

## Optional settings

| Variable | What it does |
|---|---|
| `VITE_CONTACT_ENDPOINT` | Form endpoint (for example from Formspree) so the contact form sends messages straight to your inbox. Without it, the form opens the visitor's email app. |
| `VITE_THEME_PICKER` | Set to `true` to show the colour picker button in a production build. It always shows in `npm run dev`. |

Set them in Vercel under **Settings → Environment Variables**, or as build args in `docker-compose.yml`.
