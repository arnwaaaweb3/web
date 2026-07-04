# Coinspace Web — Landing Page

Interactive 3D landing page for **Coinspace**, a decentralized knowledge economy platform for Indonesia — the next-generation P2P marketplace for knowledge assets, built on Sui blockchain with permanent Arweave storage.

## Tech Stack

- **Next.js 15** (App Router) with TypeScript (strict)
- **Tailwind CSS v3** with custom design tokens
- **Three.js** via `@react-three/fiber` + `@react-three/drei`
- **Framer Motion 11** for scroll-triggered & entrance animations

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# Open http://localhost:3000
```

## Design System

All colors are defined in `tailwind.config.js` as Tailwind utility classes:

| Token | Hex | Role |
|---|---|---|
| `cs-bg` | `#06060e` | Deep near-black background |
| `cs-surface` | `#0d0d1f` | Elevated card/surface background |
| `cs-border` | `#1a1a35` | Subtle borders |
| `cs-muted` | `#8a8aaa` | Secondary text, captions |
| `coin-purple` | `#604cc3` | Primary accent, interactive |
| `coin-purple-light` | `#7d6dd4` | Hover states, lighter purple |
| `coin-orange` | `#ff7f3e` | Secondary / CTA accent |
| `coin-cream` | `#fef4ea` | Primary text on dark |

**Fonts:** Syne (display/headings) · Plus Jakarta Sans (body/UI) · JetBrains Mono (stats/numbers)

## Features

**3D & Visual**
- [x] Interactive 3D crystalline coin (mouse-follow + auto-spin, morphing inner core, orbital rings)
- [x] Geometric node constellation network — no space/star theme
- [x] Subtle ambient particles (muted purple/gray — not space dots)
- [x] Mouse parallax on 3D objects
- [x] WebGL fallback detection

**Animations & Motion**
- [x] Scroll-progress bar (spring-animated, gradient purple → orange)
- [x] Page-load transition (logo fade + glow pulse)
- [x] Framer Motion entrance animations (stagger, slide-up)
- [x] Scroll-triggered reveals via `useInView`
- [x] Counter animation on stats (triggered on scroll-into-view)
- [x] Custom lerp-smooth magnetic cursor
- [x] 3D CSS buttons (perspective press effect)
- [x] Glassmorphism cards with hover glow

**Sections**
- [x] Hero — parallax text overlay on 3D background
- [x] Features — 6-card grid with staggered entrance + per-card accent color
- [x] Stats — animated counters (12K+ users, 3.4K+ modules, ~2.8M MIST paid, 5% fee)
- [x] How It Works — 4-step alternating timeline
- [x] CTA — email capture with full validation + success/error states
- [x] Footer — links + social icons

**Performance**
- [x] Lazy-loaded 3D scene via `next/dynamic` (no SSR)
- [x] `dpr={[1, 1.5]}` cap on Three.js canvas
- [x] `useMemo` / stable refs in 3D components
- [x] Responsive (mobile-first breakpoints)
- [x] `prefers-reduced-motion` respected

## File Structure

```
src/
  app/
    globals.css       # CSS variables, design tokens, animations, utilities
    layout.tsx        # Root layout with metadata + Google Fonts
    page.tsx          # Main page — orchestrates all sections
    api/
      waitlist/
        route.ts      # POST /api/waitlist — email capture, in-memory store
  components/
    CoinScene.tsx     # Three.js scene: coin core + constellation + particles
    Navbar.tsx        # Sticky glass nav with blur + underline hover
    HeroSection.tsx   # Parallax hero + CTAs + trust signals
    FeaturesSection.tsx # 6-card grid with per-card accent colors
    StatsSection.tsx  # Animated counter stats grid
    HowItWorksSection.tsx # 4-step alternating timeline
    CTASection.tsx    # Email capture form + success/error states
    FooterSection.tsx # Multi-column links + social icons
    CustomCursor.tsx  # Lerp-smooth magnetic cursor
    ScrollProgress.tsx # Spring-animated top progress bar
    PageTransition.tsx # Entry animation overlay
```

## API Routes

### POST `/api/waitlist`
Captures email addresses for the launch waitlist.

**Request body:**
```json
{ "email": "user@example.com" }
```

**Responses:**
- `201 Created` — `{ "success": true, "message": "You're on the list! ..." }`
- `200 OK` — `{ "success": true, "message": "You're already on the list!" }` (duplicate)
- `400 Bad Request` — `{ "success": false, "message": "Invalid email address format." }`
- `500 Internal Server Error` — `{ "success": false, "message": "Something went wrong. ..." }`

**Storage:** In-memory `Map` for now. To connect a real database, replace the `waitlist.set()` call in `route.ts` with your DB write (Supabase, PostgreSQL, etc.).

## Notes

- Replace placeholder stats in `StatsSection` with real on-chain query data when the Sui + Supabase backend is ready
- The 3D scene is client-only (`'use client'`) and lazy-loaded — safe to use alongside Next.js SSR
- All 3D components clean up their RAF listeners via `useEffect` return functions
- For production deployment, set up a database connection in `/api/waitlist` and add rate limiting
