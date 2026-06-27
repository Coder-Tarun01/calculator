# CalcStudio — Premium Online Calculator Studio

A world-class online calculator platform built with React, featuring instant calculations, beautiful charts, dark mode, SEO optimization, and a scalable architecture.

🌐 **Live Demo:** https://calcstudio.vercel.app

## Tech Stack

- React 19 + TypeScript
- Vite
- React Router
- Tailwind CSS v4
- Framer Motion
- Recharts
- React Helmet Async

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Rename your Vercel project to **`calcstudio`** (Settings → General → Project Name)
   → Live URL: **https://calcstudio.vercel.app**

2. Connect this GitHub repo or run:

```bash
npx vercel
```

## Adding a New Calculator

1. Create `src/calculators/YourCalculator.tsx`
2. Add an entry to `src/data/calculators.ts` in `calculatorRegistry`
3. Add the URL to `public/sitemap.xml`

That's it — routing, search, categories, and SEO are handled automatically.

## Features

- 7 calculators (EMI, SIP, GST, BMI, Age, Salary, Percentage)
- Instant real-time calculations
- Smart formatted inputs (₹, %)
- Synchronized sliders
- Interactive charts
- Compare mode (EMI)
- Dark / Light / System theme
- Global search
- Favorites & history (localStorage)
- Copy, share, print, PDF export
- Full SEO with structured data
- Mobile-first responsive design
- Accessible (ARIA, keyboard navigation)

## Project Structure

```text
src/
  calculators/     # Individual calculator pages
  components/      # Reusable UI components
  contexts/        # Theme, favorites, history
  data/            # Calculator & category registry
  hooks/           # Custom hooks
  pages/           # Route pages
  types/           # TypeScript types
  utils/           # Formatting, calculations, SEO
```

## License

MIT
