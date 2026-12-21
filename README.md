# Umer Farooq — Portfolio

Personal portfolio of **Umer Farooq**, Full-Stack Software Engineer (MEAN Stack) based in Karachi, Pakistan.

🔗 **Live:** https://dev-umerfarooq.vercel.app

It showcases production work in order management with AI, ERP, customs clearing, tailoring POS, event booking, healthcare and desktop messaging. Every project is presented as a case study, with my role kept clearly separate from the product itself.

![Portfolio preview](public/og-image.png)

---

## About me

I'm a software engineer at **i-Splendid** with 4+ years of experience building business software on **Angular, Node.js, Express.js and MongoDB**. I've also shipped work on .NET, SQL Server, MySQL and Electron.

- **WinqoHub** (formerly ShipKardo): full-stack, AI-powered order management system with 20+ courier integrations, selling-channel sync (Shopify, WooCommerce, Daraz), Splendid Accounts inventory sync, SMTP email and SMS. AI features: natural-language reporting on the OpenAI API, and AI agents.
- **Splendid Accounts**: Angular frontend of a multi-tenant cloud ERP (Pakistan, Saudi Arabia, Malaysia). I built sales and purchase invoices and returns, POS, inventory, CRM, profit & loss reporting, and role-based access control.
- **Mounties**: multi-location venue booking and payments platform for an Australian client — parties, drop-and-dine and general admission with Stripe deposits (Angular, ASP.NET Core, SQL Server).
- **NurseNova**: family health app — profiles, health history, records, medication & vaccination reminders and nearby-doctor search. I built the admin panel and the REST APIs consumed by the mobile app (Angular, Node.js, MySQL).
- **WinQo**: Electron desktop app that turns WhatsApp numbers into an automated messaging gateway, pulling tasks from Splendid Accounts, WinqoHub or any custom API (whatsapp-web.js, SQLite).
- **Manifest ERP** (formerly ClearPort ERP): multi-tenant customs-clearing and freight-forwarding ERP — 17-step workflow, 14 customs stages, billing with tax codes, banks, period locking and 18 reports (React, Node.js, PostgreSQL, Prisma). [Live app](https://app-manifest-erp.vercel.app/)
- **Vantra ERP** (formerly Cuba POS): multi-company trading ERP — sales, purchases, moving-average inventory, POS, automatic double-entry accounting and 20 reports (Angular 21, Node.js, MySQL). [Live app](https://app-vantra-erp.vercel.app/)
- **Toolnest** (formerly Atlas Workspace): local-first productivity and design platform — 113 browser tools, resume builder, Writer, Sheets with a formula engine, Invoice Studio and design studios with 615 templates, no backend (Next.js, React, TypeScript, IndexedDB). [Live app](https://app-toolnest.vercel.app/)
- **Alam Pakwan House**: live catering website and admin CMS — inquiry pipeline, quotation builder (PDF / WhatsApp), events calendar, live chat and a CMS for every page (React, Node.js, Express, MongoDB, Zod). [Live site](https://app-alam-pakwan-house.vercel.app/)
- **Atelier One** (formerly RobeApp): multi-company tailoring business suite — measurements for 7 garment types, workshop orders, no-oversell meter-based stock, payments, wages and 13 reports (Angular 18, Node.js, MongoDB). [Live app](https://app-atelier-one.vercel.app/)
- 🏆 Employee of the Month at i-Splendid, April 2024.

---

## Features

- Two views from one site: a welcome screen asks whether the visitor needs something built or is hiring, then shows a **project view** (services, process, case studies; orange accent) or a **hiring view** (engineering depth, experience, skills, CV; blue accent). The choice is remembered, can be switched from the footer, and can be shared directly with `/#clients` or `/#companies`
- Responsive, dark design built from a custom design system (Tailwind CSS v4 tokens)
- Full-screen case studies that expand out of the clicked card, with animated pipelines, metrics and prev/next navigation; deep-linkable at `#work/<id>`
- Motion: word-by-word hero reveal, pointer-parallax light, count-up stats, cursor spotlight cards, tech marquee, scroll progress and a self-drawing experience timeline (Motion)
- Downloadable CV (`public/Umer-Farooq-CV.pdf`)
- Integration map showing the selling channels, couriers and AI layer in WinqoHub
- Illustrative UI sketches for proprietary work, so no confidential screenshots are exposed
- Scroll-reveal animations with full `prefers-reduced-motion` support
- Keyboard accessible: skip link, visible focus states and a focus-trapped mobile menu
- SEO-ready: meta tags, Open Graph image, `Person` structured data, and a sitemap and canonical URL generated at build time
- No runtime dependency on external APIs, so the site works even if GitHub's API is down

---

## Tech stack

| Area      | Tools                                      |
| --------- | ------------------------------------------ |
| Framework | React 19 · TypeScript                      |
| Build     | Vite                                       |
| Styling   | Tailwind CSS v4                            |
| Animation | Motion · CSS                               |
| Icons     | Lucide                                     |
| Quality   | ESLint · TypeScript strict mode            |
| Hosting   | Vercel (any static host works)             |

---

## Getting started

Requires **Node.js 20.19+** (or 22.12+).

```bash
git clone https://github.com/umerfarooq8743/Portfolio.git
cd Portfolio
npm install
npm start
```

Then open http://localhost:5173.

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm start`         | Start the dev server with hot reload         |
| `npm run build`     | Type-check, then build for production into `dist/` |
| `npm run preview`   | Preview the production build locally         |
| `npm run lint`      | Run ESLint                                   |
| `npm run typecheck` | Run the TypeScript checks                    |

---

## Editing content

All text lives in **`src/data/`**: projects, experience, skills, links and stats in `profile.ts`; each view's navigation, section order, hero and contact copy in `audiences.ts`; services, process and reasons for clients in `client.ts`. Most updates need no component changes.

```
src/
├── types/audience.ts    ← shared enums (Audience, SectionId) and interfaces
├── data/profile.ts      ← portfolio content
├── data/audiences.ts    ← per-view layout and copy
├── data/client.ts       ← client-view content
├── data/theme.ts        ← accent colours per view (mirrors index.css)
├── lib/                 ← pure, unit- and mutation-tested logic
├── context/             ← AudienceProvider (current view, remembered choice)
├── components/          ← page sections (Hero, Services, Projects, …) and the welcome screen
├── components/ui/       ← reusable pieces (Reveal, Tag, ButtonLink, icons)
├── hooks/               ← useAudience, active-section tracking, spotlight
└── index.css            ← design tokens, per-view accents and shared styles
public/                  ← photos, favicon, social preview image, CV PDF
```

---

## Deployment

1. Push this repo to GitHub.
2. Import it on [Vercel](https://vercel.com). Vite is detected automatically: the build command is `npm run build` and the output directory is `dist`.
3. Optional: add a `SITE_URL` environment variable, such as `https://your-domain.com`. The build then adds a canonical link, absolute Open Graph URLs and `sitemap.xml`.

Every push to `main` redeploys the site.

---

## Contact

- **LinkedIn:** [in/umerfarooq-dev](https://www.linkedin.com/in/umerfarooq-dev)
- **GitHub:** [@umerfarooq8743](https://github.com/umerfarooq8743)
- **Email:** s.m.umerfarooq8743@gmail.com

---

© Umer Farooq. All rights reserved. The source code is shared for reference; please don't republish this portfolio as your own.
