# THE 25TH HOUR — Beyond 24. Beyond limits.
A fictional concept website (React + Vite + Tailwind + Framer Motion + Lucide).

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build -> dist/
    npm run preview

## Deploy
Vercel / Netlify: import the repo; `vercel.json` and `netlify.toml` are included (build: `npm run build`, output: `dist`).

## Photography
The Dreams cards load `public/images/dream-1.jpg … dream-4.jpg` (lazy-loaded). Add four cinematic photos (~1600px wide, compressed) with those names. Without them, cards fall back to a designed gradient.
Suggested: 1 – person at a window at dawn · 2 – hands over an open book/laptop at night · 3 – a workshop or studio · 4 – family at a sunset table.

## Palette
#080E1B · #111B2E · #438BFF · #C7A66B · #F5F7FF · #8995AA (see `tailwind.config.js`)
