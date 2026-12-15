# Digital Solutions Studio – Website (Version 1)

React + Vite static site, ready for GitHub and Cloudflare Pages.

## Run locally
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in frontend/dist
```

## Make it yours
1. Edit `frontend/src/config.js`: brand name, email, WhatsApp number (country code, no +).
2. Add real projects to `frontend/src/data/projects.js` and genuine feedback to `testimonials.js`. Empty lists show an honest placeholder; no fake content.
3. Replace `example.pages.dev` in `frontend/public/sitemap.xml` and `robots.txt` with your real domain.
4. Review Privacy and Terms in `frontend/src/pages/Pages.jsx` with a professional.

## Forms
With no setup, forms prepare a message the visitor sends via WhatsApp or email. To receive enquiries directly, create a form endpoint (e.g. Formspree) and set `VITE_FORM_ENDPOINT` (Cloudflare Pages: Settings, Environment variables).

## Deploy (Cloudflare Pages)
Push to GitHub, then in Cloudflare Pages: Create project, connect the repo, and set:
- Root directory: `frontend`
- Build command: `npm run build`
- Build output directory: `dist`

`public/_redirects` makes page refreshes work on every route.

## Later (Version 2)
Backend (Flask/FastAPI + MySQL), admin dashboard, customer portal. See `docs/`.
