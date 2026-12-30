# harshanapraveen.best

Portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS, next-themes, lucide-react and Resend.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

All text, links, projects, beyond coding, education and certifications are in [data/site.ts](data/site.ts). The certifications section appears once its array has an entry.

## Assets in `public/`

- `images/hero-bg.webp`: hero background photo.
- `resume.pdf`: the CV.
- `events/`: small event photos for Beyond coding.
- `certificates/`: certificate pictures, 800 x 565.
- `projects/`: screenshots. Set each image's width and height in `data/site.ts`.

## Theme

Colour tokens are CSS variables at the top of [app/globals.css](app/globals.css), one set per theme.

## Contact form

`app/api/contact/route.ts` sends through Resend from `contact@harshanapraveen.best`. Put `RESEND_API_KEY=...` in `.env.local` (never committed) and in the Vercel project settings.
