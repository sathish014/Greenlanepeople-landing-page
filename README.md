# GreenLane People — Landing Page

Marketing landing page for the GreenLane healthcare AI platform: voice reception, messaging, workflow automation and patient engagement.

Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Motion** for animation and **React Three Fiber** for the 3D scenes.

## Features

- Responsive, mobile-first layout with a sticky header, scrollspy navigation and a mobile menu
- Hero section with a 3D tilt and parallax scene, a live phone-chat demo and a voice waveform
- Before/after comparison slider, a bento platform grid and an accessible capabilities tab set (keyboard arrows, Home and End)
- "How it works" orbit with auto-advance and play/pause controls
- Lazy-loaded WebGL scenes: an AI core and an interactive globe. They mount only near the viewport, pause off-screen and fall back when WebGL is not available
- Demo request form with client and server validation (`POST /api/demo`)
- Cookie consent banner, FAQ, back-to-top and a scroll progress bar
- Respects `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command         | What it does                 |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the dev server         |
| `npm run build` | Create a production build    |
| `npm run start` | Serve the production build   |
| `npm run lint`  | Run ESLint                   |

## Project structure

```
app/
  layout.tsx          Fonts, metadata, Material Symbols icon subset
  page.tsx            Page composition
  globals.css         Tailwind theme tokens and custom styles
  api/demo/route.ts   Demo-request endpoint (validation only)
components/
  Header, Hero, Challenge, Platform, Capabilities, HowItWorks,
  Sections, DemoCTA, Consent ...
  motion.tsx          Reveal, SplitHeading and Magnetic helpers
  three/              AICore, Globe and Lazy3D (WebGL)
lib/
  content.ts          All copy and data for the page
  icons.ts            Material Symbols used (add new icons here)
```

## Notes

- Page copy lives in `lib/content.ts`.
- To use a new Material icon, add its name to `lib/icons.ts`; otherwise it will not be included in the font subset.
- `app/api/demo/route.ts` validates submissions but does not yet forward them anywhere. Connect it to your CRM or email service before going live.
