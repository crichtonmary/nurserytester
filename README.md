# St Mark's Hall — Redesign Concept (Practice Project)

This is a **practice redesign concept**, not a live or commissioned website.
It reimagines the public content already on stmarkshall.co.uk (Wix) as a
modern, warm, playful site — built to demonstrate what's possible, for use
as a portfolio / pitch piece when approaching nursery schools.

It is **not affiliated with or endorsed by St Mark's Hall**. Don't publish
it live under their name or domain — use it as a private demo when you
speak with them, or as a portfolio case study with attribution ("concept
redesign, not commissioned").

## Stack

Next.js (App Router) + Tailwind CSS v4 — same workflow as your portfolio
site, so it deploys straight to Vercel via GitHub.

## Pages

- `/` — Home
- `/welcome` — Headmaster's Welcome
- `/values` — Values & Aims
- `/admissions` — Admissions
- `/contact` — Contact (demo form, not wired to send email)

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploy (same flow as your portfolio)

```bash
npm run build   # sanity check it builds
```

1. Push this folder to a new GitHub repo.
2. Import the repo in Vercel → it will auto-detect Next.js and deploy.

## Using this as a pitch

When you show this to a nursery, frame it as: "Here's a quick concept of
what your site could look like — built in an afternoon." Swap in their
real logo, photos, and copy before sending anything further.
