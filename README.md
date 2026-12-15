# Sandeep Monkolla — Portfolio

A responsive personal portfolio for Sandeep Monkolla, built with **Next.js App Router, React, TypeScript, Tailwind CSS 4, and custom CSS**.

## Features

- Premium dark, subtle space-inspired design with optional light theme
- Responsive layouts and mobile navigation
- Project filtering and accessible case-study detail dialogs
- Professional experience and grouped technical skills
- Contact links and copy-email interaction
- Printable / save-as-PDF resume at `/resume`
- SEO metadata, sitemap, robots.txt, SVG favicon
- No API keys, database, paid service, or custom environment variables required

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Before publishing, validate:

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploy to Vercel

1. Sign in to https://vercel.com with GitHub.
2. Select **Add New → Project** and import `monkollasandeep/sandeep-monkolla-portfolio`.
3. Choose the **Next.js** framework preset. Keep the root directory as `./`.
4. Click **Deploy**. No environment variables are needed.
5. Once deployed, update `metadataBase` in `app/layout.tsx`, and URLs in `app/sitemap.ts` and `app/robots.ts` if your final domain differs from `sandeepmonkolla.vercel.app`.

## Edit portfolio content

All public profile information, case studies, experience and skill categories live in `lib/content.ts`. Edit that file to update the site and printable resume together.

The resume page is a **printable public summary**, not an imported original PDF. Use **Save as PDF** from your browser's print dialog.

**Privacy note:** Enterprise case studies intentionally omit internal screenshots, metrics, proprietary code and confidential implementation details. Review all published work descriptions against employer policies before sharing.

## Future additions

- Your own approved professional photograph
- External demos or public code links for independent projects
- Real screenshots for projects with publication rights
- A custom domain
- Blog posts / engineering articles

## Credits

Original layout and visual treatment created for this portfolio. Icons by Lucide.
