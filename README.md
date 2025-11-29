🌱 Sustainability Startups — India

A modern, fast, beautifully designed Next.js 14 App Router project featuring a curated directory of sustainability-focused startups.

Built as part of an Internship Assessment to demonstrate ability in:

Frontend architecture

Modern React patterns

UI/UX design

Data-driven dynamic pages

Fast iteration using AI tools

🚀 Live Demo

➡️ https://sustainability-startups.vercel.app/

📦 Features
✅ Programmatic Static Pages

200+ startups rendered using Static Site Generation (SSG)

Each startup gets its own dynamic URL:
/startups/<slug>

✅ Search, Filter & Sort

Search by name or tags

Sector-based filtering

Sort by Top Impact or Top Funded

Paginated list for performance

✅ Clean UI + Dark Mode

Tailwind-powered design

Animated layout

Beautiful glassmorphism cards

Fully responsive (mobile + desktop)

Dark mode toggle with smooth transitions

✅ Detail Pages

Every startup detail page includes:

Funding, stage, founded year

Sector, HQ location

Description

Related startups (same sector)

✅ Special Pages

/top-funded → Top 20 most funded startups

/tags/<tag> → Grouped view of startups by tag

/startups → Complete searchable directory

/ → Home page with stunning hero + features

✅ SEO Optimized

Automatic metadata for every startup

Dynamic sitemap (/sitemap.xml)

Clean URLs

No unused scripts

Fast LCP & CLS

✅ Folder Structure (Highly Scalable)

Industry-standard layout using Next.js App Router:

src/
 ├─ app/
 │   ├─ startups/
 │   │   ├─ page.tsx
 │   │   └─ [slug]/page.tsx
 │   ├─ top-funded/page.tsx
 │   ├─ tags/[tag]/page.tsx
 │   ├─ layout.tsx
 │   ├─ globals.css
 │   └─ sitemap.js
 ├─ components/
 │   ├─ ui/
 │   ├─ startups/
 │   └─ LayoutWrapper.tsx
 ├─ lib/
 │   ├─ server/loadStartups.ts
 │   └─ utils.ts
 └─ types/


✔ Clear separation of Server Components, Client Components, UI components, and business logic.

🛠 Tech Stack

Next.js 14 (App Router)

React 18

TypeScript

Tailwind CSS

Lucide Icons

Static JSON Dataset

Vercel (Deployment)

🗂 Dataset

Source: Self-curated dataset inspired by Crunchbase & Tracxn
File: data/startups-full.json
Contains:

Name

Logo

Sector

Tags

Funding USD

Stage

Description

Impact score

HQ (City, India)

🤖 AI Tools Used (Requirement)

These tools were used responsibly for scaffolding, styling inspiration, and refactoring:

ChatGPT (UI components, optimization)

Cursor AI (refactoring + file structuring)

GitHub Copilot (utility functions & repetitive tasks)

Example AI Prompts:

“Refactor this component into re-usable UI blocks without changing design.”

“Make these cards responsive with Tailwind and keep dark mode support.”

“Optimize this list component using useMemo and avoid unnecessary re-renders.”

📄 How Data is Loaded

Since no database is allowed:

✔ Data is stored in data/startups-full.json
✔ Loaded via server-only file read inside:

src/lib/server/loadStartups.ts


This ensures:

No fs errors

Data loads only on the server

Client bundle stays lightweight

🌐 Sitemap

Automatically generated at:

/sitemap.xml


Built using Next.js App Router built-in sitemap generator.

🚧 What I Would Improve With 2 More Days

Add charts (funding distribution, sectors breakdown)

Add bookmarking / favorites using localStorage

Add animations (Framer Motion) to detail pages

Build a CMS script to auto-scrape real startups

Add category pages like “Best ClimateTech Startups”