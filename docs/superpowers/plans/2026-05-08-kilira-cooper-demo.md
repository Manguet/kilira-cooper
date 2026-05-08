# Kilira Cooper — Demo Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 5-page demo site for horror gaming streamer Kilira Cooper, deployable on Vercel, with real Twitch live status and YouTube videos on the homepage, and placeholder content on the 4 other pages.

**Architecture:** Top-down approach — homepage first (with live API data), then 4 secondary pages (full design, placeholder content). APIs are proxied through Next.js route handlers to keep keys server-side. Design system tokens emerge from building the homepage.

**Tech Stack:** Next.js 15+ (App Router), Tailwind CSS v4, Framer Motion, Lenis, Vercel · Tests: Jest + React Testing Library

---

## File Map

```
app/
  layout.tsx                    ← Root layout (fonts, Lenis, metadata)
  page.tsx                      ← Homepage (assembles all home sections)
  lives/page.tsx
  videos/page.tsx
  univers/page.tsx
  partenaires/page.tsx
  api/
    twitch/route.ts             ← Proxy Twitch Helix, cache 60s
    youtube/route.ts            ← Proxy YouTube Data v3, cache 300s
components/
  layout/
    Header.tsx                  ← Sticky nav + live badge
    Footer.tsx                  ← Copyright + easter egg
  home/
    HeroSection.tsx             ← Animated hero, tagline, CTA
    LiveStatus.tsx              ← Real-time Twitch status
    StreamPlanning.tsx          ← 3 static cards Mer/Ven/Sam
    VideoGrid.tsx               ← Last 6 YouTube videos
    GameShowcase.tsx            ← 5 placeholder game cards
    SocialLinks.tsx             ← Platform icons
  ui/
    Button.tsx
    Card.tsx
    LiveBadge.tsx               ← Pulsing red dot
lib/
  twitch.ts                     ← fetchTwitchStatus()
  youtube.ts                    ← fetchLatestVideos()
  types.ts                      ← TwitchStatus, YoutubeVideo interfaces
styles/
  globals.css                   ← Tailwind + color tokens
```

---

## Task 1: Project initialization

**Files:**
- Create: `package.json`, `next.config.ts`, `tailwind.config.ts`, `tsconfig.json`
- Create: `styles/globals.css`
- Create: `.env.local.example`

- [ ] **Step 1: Bootstrap Next.js project**

```bash
cd /var/www/kilira-cooper
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*"
```

- [ ] **Step 2: Install dependencies**

```bash
npm install framer-motion lenis @lenis/react
npm install lucide-react
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @types/jest
```

- [ ] **Step 3: Configure Jest**

Create `jest.config.ts`:
```typescript
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
}

export default createJestConfig(config)
```

Create `jest.setup.ts`:
```typescript
import '@testing-library/jest-dom'
```

- [ ] **Step 4: Configure Tailwind with design tokens**

Replace the content of `styles/globals.css`:
```css
@import "tailwindcss";

:root {
  --color-bg-primary: #0A0606;
  --color-bg-secondary: #15100F;
  --color-accent-red: #8B0E1A;
  --color-accent-purple: #3C1F4D;
  --color-text-primary: #EDE6E0;
  --color-text-secondary: #8A8581;
}

@theme {
  --color-bg-primary: #0A0606;
  --color-bg-secondary: #15100F;
  --color-accent-red: #8B0E1A;
  --color-accent-purple: #3C1F4D;
  --color-text-primary: #EDE6E0;
  --color-text-secondary: #8A8581;
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

html {
  background-color: #0A0606;
  color: #EDE6E0;
}

* {
  box-sizing: border-box;
}
```

- [ ] **Step 5: Add Google Fonts to root layout**

Replace `app/layout.tsx`:
```tsx
import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, JetBrains_Mono } from 'next/font/google'
import '@/styles/globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-display',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Kilira Cooper — Vendeuse de Cauchemar',
  description: 'Streams horreur, gaming et frissons garantis.',
  openGraph: {
    title: 'Kilira Cooper',
    description: 'Vendeuse de Cauchemar sur internet',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-bg-primary text-text-primary font-body antialiased">
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 6: Create .env.local.example**

```bash
# Twitch API (https://dev.twitch.tv/console)
TWITCH_CLIENT_ID=your_client_id_here
TWITCH_CLIENT_SECRET=your_client_secret_here
TWITCH_CHANNEL_LOGIN=KiliraTV

# YouTube API (https://console.cloud.google.com)
YOUTUBE_API_KEY=your_api_key_here
# Find channel ID at: https://www.youtube.com/@KiliraCooper → About → Share → Copy channel ID
KILIRA_YOUTUBE_CHANNEL_ID=UCxxxxxxxxxxxxxxxx
```

- [ ] **Step 7: Verify project boots**

```bash
npm run dev
```

Expected: server running on http://localhost:3000, default Next.js page visible.

- [ ] **Step 8: Commit**

```bash
git init
git add .
git commit -m "feat: init Next.js 15 project with Tailwind tokens and fonts"
```

---

## Task 2: Types & API utilities

**Files:**
- Create: `lib/types.ts`
- Create: `lib/twitch.ts`
- Create: `lib/youtube.ts`
- Create: `__tests__/lib/twitch.test.ts`
- Create: `__tests__/lib/youtube.test.ts`

- [ ] **Step 1: Define shared types**

Create `lib/types.ts`:
```typescript
export interface TwitchStatus {
  isLive: boolean
  title: string | null
  gameName: string | null
  thumbnailUrl: string | null
  viewerCount: number | null
}

export interface YoutubeVideo {
  id: string
  title: string
  thumbnailUrl: string
  publishedAt: string
  url: string
}
```

- [ ] **Step 2: Write failing tests for Twitch utility**

Create `__tests__/lib/twitch.test.ts`:
```typescript
import { parseTwitchResponse } from '@/lib/twitch'

describe('parseTwitchResponse', () => {
  it('returns isLive: true when stream data present', () => {
    const raw = {
      data: [{
        title: 'Poppy Playtime ep3',
        game_name: 'Poppy Playtime',
        thumbnail_url: 'https://example.com/thumb-{width}x{height}.jpg',
        viewer_count: 3200,
      }],
    }
    const result = parseTwitchResponse(raw)
    expect(result.isLive).toBe(true)
    expect(result.title).toBe('Poppy Playtime ep3')
    expect(result.gameName).toBe('Poppy Playtime')
    expect(result.thumbnailUrl).toBe('https://example.com/thumb-1280x720.jpg')
    expect(result.viewerCount).toBe(3200)
  })

  it('returns isLive: false when data array is empty', () => {
    const result = parseTwitchResponse({ data: [] })
    expect(result.isLive).toBe(false)
    expect(result.title).toBeNull()
    expect(result.gameName).toBeNull()
  })
})
```

- [ ] **Step 3: Run test to verify it fails**

```bash
npx jest __tests__/lib/twitch.test.ts --no-coverage
```

Expected: FAIL — `parseTwitchResponse` not defined.

- [ ] **Step 4: Implement Twitch utility**

Create `lib/twitch.ts`:
```typescript
import type { TwitchStatus } from './types'

export function parseTwitchResponse(raw: { data: Record<string, unknown>[] }): TwitchStatus {
  if (!raw.data || raw.data.length === 0) {
    return { isLive: false, title: null, gameName: null, thumbnailUrl: null, viewerCount: null }
  }
  const stream = raw.data[0]
  const rawThumb = stream.thumbnail_url as string
  return {
    isLive: true,
    title: (stream.title as string) ?? null,
    gameName: (stream.game_name as string) ?? null,
    thumbnailUrl: rawThumb.replace('{width}', '1280').replace('{height}', '720'),
    viewerCount: (stream.viewer_count as number) ?? null,
  }
}
```

- [ ] **Step 5: Run test to verify it passes**

```bash
npx jest __tests__/lib/twitch.test.ts --no-coverage
```

Expected: PASS (2 tests)

- [ ] **Step 6: Write failing tests for YouTube utility**

Create `__tests__/lib/youtube.test.ts`:
```typescript
import { parseYoutubeResponse } from '@/lib/youtube'

describe('parseYoutubeResponse', () => {
  it('maps API items to YoutubeVideo shape', () => {
    const raw = {
      items: [{
        id: { videoId: 'abc123' },
        snippet: {
          title: 'Baby in Yellow - Episode 1',
          publishedAt: '2024-10-01T18:00:00Z',
          thumbnails: { high: { url: 'https://i.ytimg.com/vi/abc123/hqdefault.jpg' } },
        },
      }],
    }
    const result = parseYoutubeResponse(raw)
    expect(result).toHaveLength(1)
    expect(result[0]).toEqual({
      id: 'abc123',
      title: 'Baby in Yellow - Episode 1',
      thumbnailUrl: 'https://i.ytimg.com/vi/abc123/hqdefault.jpg',
      publishedAt: '2024-10-01T18:00:00Z',
      url: 'https://www.youtube.com/watch?v=abc123',
    })
  })

  it('returns empty array when items missing', () => {
    expect(parseYoutubeResponse({ items: [] })).toEqual([])
  })
})
```

- [ ] **Step 7: Run test to verify it fails**

```bash
npx jest __tests__/lib/youtube.test.ts --no-coverage
```

Expected: FAIL — `parseYoutubeResponse` not defined.

- [ ] **Step 8: Implement YouTube utility**

Create `lib/youtube.ts`:
```typescript
import type { YoutubeVideo } from './types'

export function parseYoutubeResponse(raw: { items: Record<string, unknown>[] }): YoutubeVideo[] {
  if (!raw.items) return []
  return raw.items.map((item) => {
    const id = (item.id as Record<string, string>).videoId
    const snippet = item.snippet as Record<string, unknown>
    const thumbnails = snippet.thumbnails as Record<string, { url: string }>
    return {
      id,
      title: snippet.title as string,
      thumbnailUrl: thumbnails.high?.url ?? thumbnails.default?.url ?? '',
      publishedAt: snippet.publishedAt as string,
      url: `https://www.youtube.com/watch?v=${id}`,
    }
  })
}
```

- [ ] **Step 9: Run test to verify it passes**

```bash
npx jest __tests__/lib/youtube.test.ts --no-coverage
```

Expected: PASS (2 tests)

- [ ] **Step 10: Commit**

```bash
git add lib/ __tests__/
git commit -m "feat: add Twitch and YouTube parsing utilities with tests"
```

---

## Task 3: API Route Handlers

**Files:**
- Create: `app/api/twitch/route.ts`
- Create: `app/api/youtube/route.ts`

> These route handlers act as server-side proxies. API keys never reach the browser. Responses include `Cache-Control` headers for Vercel edge caching.

- [ ] **Step 1: Set up .env.local with your real keys**

Copy `.env.local.example` to `.env.local` and fill in:
```
TWITCH_CLIENT_ID=<your id>
TWITCH_CLIENT_SECRET=<your secret>
TWITCH_CHANNEL_LOGIN=KiliraTV
YOUTUBE_API_KEY=<your key>
KILIRA_YOUTUBE_CHANNEL_ID=<channel id>
```

To find KiliraTV Twitch channel ID, go to https://dev.twitch.tv/console, create an app (category: Website Integration), copy Client ID and generate a secret.

To find the YouTube channel ID, navigate to https://www.youtube.com/@KiliraCooper, click "About" then the share icon → "Copy channel ID".

- [ ] **Step 2: Create Twitch route handler**

Create `app/api/twitch/route.ts`:
```typescript
import { NextResponse } from 'next/server'
import { parseTwitchResponse } from '@/lib/twitch'

async function getTwitchToken(): Promise<string> {
  const res = await fetch('https://id.twitch.tv/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.TWITCH_CLIENT_ID!,
      client_secret: process.env.TWITCH_CLIENT_SECRET!,
      grant_type: 'client_credentials',
    }),
  })
  const data = await res.json()
  return data.access_token as string
}

export async function GET() {
  try {
    const token = await getTwitchToken()
    const channelLogin = process.env.TWITCH_CHANNEL_LOGIN ?? 'KiliraTV'
    const res = await fetch(
      `https://api.twitch.tv/helix/streams?user_login=${channelLogin}`,
      {
        headers: {
          'Client-ID': process.env.TWITCH_CLIENT_ID!,
          Authorization: `Bearer ${token}`,
        },
        next: { revalidate: 60 },
      }
    )
    const raw = await res.json()
    const status = parseTwitchResponse(raw)
    return NextResponse.json(status, {
      headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=30' },
    })
  } catch {
    return NextResponse.json(
      { isLive: false, title: null, gameName: null, thumbnailUrl: null, viewerCount: null },
      { status: 200 }
    )
  }
}
```

- [ ] **Step 3: Create YouTube route handler**

Create `app/api/youtube/route.ts`:
```typescript
import { NextResponse } from 'next/server'
import { parseYoutubeResponse } from '@/lib/youtube'

export async function GET() {
  try {
    const channelId = process.env.KILIRA_YOUTUBE_CHANNEL_ID
    const apiKey = process.env.YOUTUBE_API_KEY
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?channelId=${channelId}&order=date&maxResults=6&part=snippet&type=video&key=${apiKey}`,
      { next: { revalidate: 300 } }
    )
    const raw = await res.json()
    const videos = parseYoutubeResponse(raw)
    return NextResponse.json(videos, {
      headers: { 'Cache-Control': 's-maxage=300, stale-while-revalidate=60' },
    })
  } catch {
    return NextResponse.json([], { status: 200 })
  }
}
```

- [ ] **Step 4: Verify routes work locally**

```bash
npm run dev
```

Open in browser:
- http://localhost:3000/api/twitch → should return `{"isLive":false,...}` or live data
- http://localhost:3000/api/youtube → should return array of 6 video objects

- [ ] **Step 5: Commit**

```bash
git add app/api/
git commit -m "feat: add Twitch and YouTube API route handlers with server-side caching"
```

---

## Task 4: UI Primitives

**Files:**
- Create: `components/ui/Button.tsx`
- Create: `components/ui/Card.tsx`
- Create: `components/ui/LiveBadge.tsx`

- [ ] **Step 1: Create Button component**

Create `components/ui/Button.tsx`:
```tsx
import { type ButtonHTMLAttributes } from 'react'
import Link from 'next/link'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline'
  href?: string
}

export function Button({ variant = 'primary', href, children, className = '', ...props }: ButtonProps) {
  const base = 'inline-flex items-center gap-2 px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer'
  const variants = {
    primary: 'bg-accent-red text-text-primary hover:bg-accent-red/80',
    outline: 'border border-text-secondary/30 text-text-primary hover:border-text-primary/60',
  }
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>
  }
  return <button className={classes} {...props}>{children}</button>
}
```

- [ ] **Step 2: Create Card component**

Create `components/ui/Card.tsx`:
```tsx
interface CardProps {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-bg-secondary border border-white/5 rounded-sm ${className}`}>
      {children}
    </div>
  )
}
```

- [ ] **Step 3: Create LiveBadge component**

Create `components/ui/LiveBadge.tsx`:
```tsx
export function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-mono font-semibold tracking-widest text-text-primary">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-red opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-red" />
      </span>
      LIVE
    </span>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add components/ui/
git commit -m "feat: add Button, Card, LiveBadge UI primitives"
```

---

## Task 5: Layout — Header & Footer

**Files:**
- Create: `components/layout/Header.tsx`
- Create: `components/layout/Footer.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create Header**

Create `components/layout/Header.tsx`:
```tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LiveBadge } from '@/components/ui/LiveBadge'
import { useState, useEffect } from 'react'
import type { TwitchStatus } from '@/lib/types'

const NAV_LINKS = [
  { href: '/lives', label: 'Lives' },
  { href: '/videos', label: 'Vidéos' },
  { href: '/univers', label: 'Univers' },
  { href: '/partenaires', label: 'Partenaires' },
]

export function Header() {
  const pathname = usePathname()
  const [isLive, setIsLive] = useState(false)

  useEffect(() => {
    fetch('/api/twitch')
      .then((r) => r.json())
      .then((data: TwitchStatus) => setIsLive(data.isLive))
      .catch(() => {})
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-bg-primary/90 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="font-display text-xl font-semibold tracking-widest text-text-primary hover:text-accent-red transition-colors">
          K
        </Link>
        <nav className="flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm tracking-wide transition-colors ${
                pathname === href
                  ? 'text-text-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {label}
            </Link>
          ))}
          {isLive && <LiveBadge />}
        </nav>
      </div>
    </header>
  )
}
```

- [ ] **Step 2: Create Footer**

Create `components/layout/Footer.tsx`:
```tsx
export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-24">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-text-secondary text-sm">
          © {new Date().getFullYear()} Kilira Cooper — Tous droits réservés
        </p>
        <p className="text-text-secondary/40 text-xs font-mono">
          // les cauchemars ne s&apos;arrêtent jamais vraiment
        </p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Add Header and Footer to root layout**

Modify `app/layout.tsx` — add imports and wrap children:
```tsx
// Add these imports at the top
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

// Replace the body content:
<body className="bg-bg-primary text-text-primary font-body antialiased">
  <Header />
  <main className="pt-14">
    {children}
  </main>
  <Footer />
</body>
```

- [ ] **Step 4: Verify header and footer render**

```bash
npm run dev
```

Open http://localhost:3000. Expected: sticky header with K logo + nav links, footer at bottom.

- [ ] **Step 5: Commit**

```bash
git add components/layout/ app/layout.tsx
git commit -m "feat: add sticky header with live badge and footer with easter egg"
```

---

## Task 6: Homepage — HeroSection

**Files:**
- Create: `components/home/HeroSection.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create HeroSection**

Create `components/home/HeroSection.tsx`:
```tsx
'use client'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      {/* Animated fog/particle background */}
      <div className="absolute inset-0 bg-gradient-radial from-accent-purple/10 via-transparent to-transparent" />
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-accent-red/5"
            style={{
              width: Math.random() * 300 + 50,
              height: Math.random() * 300 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 40 - 20],
              y: [0, Math.random() * 40 - 20],
              opacity: [0.03, 0.08, 0.03],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl">
        <motion.p
          className="text-text-secondary text-sm tracking-[0.3em] uppercase mb-6 font-mono"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Vendeuse de Cauchemar sur internet
        </motion.p>

        <motion.h1
          className="font-display text-6xl sm:text-8xl font-light tracking-tight text-text-primary mb-6 leading-none"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Kilira
          <br />
          <span className="text-accent-red">Cooper</span>
        </motion.h1>

        <motion.p
          className="text-text-secondary text-lg mb-10 max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Streams horreur • gaming • frissons garantis
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Button href="https://www.twitch.tv/KiliraTV" variant="primary">
            Regarder sur Twitch
          </Button>
          <Button href="https://www.youtube.com/@KiliraCooper" variant="outline">
            Chaîne YouTube
          </Button>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-text-secondary/30 mx-auto" />
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Replace app/page.tsx**

```tsx
import { HeroSection } from '@/components/home/HeroSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
    </>
  )
}
```

- [ ] **Step 3: Verify hero renders**

```bash
npm run dev
```

Open http://localhost:3000. Expected: dark full-screen hero with animated particles, Kilira Cooper title in red, two CTA buttons, scroll indicator.

- [ ] **Step 4: Commit**

```bash
git add components/home/HeroSection.tsx app/page.tsx
git commit -m "feat: add immersive hero section with Framer Motion particles"
```

---

## Task 7: Homepage — LiveStatus

**Files:**
- Create: `components/home/LiveStatus.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create LiveStatus component**

Create `components/home/LiveStatus.tsx`:
```tsx
'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LiveBadge } from '@/components/ui/LiveBadge'
import { Button } from '@/components/ui/Button'
import type { TwitchStatus } from '@/lib/types'

export function LiveStatus() {
  const [status, setStatus] = useState<TwitchStatus | null>(null)

  useEffect(() => {
    fetch('/api/twitch')
      .then((r) => r.json())
      .then(setStatus)
      .catch(() => {})
  }, [])

  if (!status) return null

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {status.isLive ? (
            <div className="border border-accent-red/30 bg-accent-red/5 rounded-sm p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {status.thumbnailUrl && (
                <img
                  src={status.thumbnailUrl}
                  alt="Stream en cours"
                  className="w-full sm:w-64 rounded-sm object-cover aspect-video"
                />
              )}
              <div className="flex flex-col gap-3">
                <LiveBadge />
                <h2 className="font-display text-2xl text-text-primary">{status.title}</h2>
                {status.gameName && (
                  <p className="text-text-secondary text-sm font-mono">{status.gameName}</p>
                )}
                {status.viewerCount && (
                  <p className="text-text-secondary text-sm">{status.viewerCount.toLocaleString('fr-FR')} spectateurs</p>
                )}
                <Button href="https://www.twitch.tv/KiliraTV" variant="primary" className="self-start mt-2">
                  Rejoindre le stream
                </Button>
              </div>
            </div>
          ) : (
            <div className="border border-white/5 bg-bg-secondary rounded-sm p-8 text-center">
              <p className="text-text-secondary text-sm font-mono tracking-widest uppercase mb-2">Hors live</p>
              <p className="text-text-primary font-display text-xl mb-4">Prochain rendez-vous : Mer, Ven ou Sam à 21h</p>
              <Button href="https://www.twitch.tv/KiliraTV" variant="outline" className="mx-auto">
                S&apos;abonner sur Twitch
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add LiveStatus to homepage**

Modify `app/page.tsx`:
```tsx
import { HeroSection } from '@/components/home/HeroSection'
import { LiveStatus } from '@/components/home/LiveStatus'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LiveStatus />
    </>
  )
}
```

- [ ] **Step 3: Verify live status renders**

```bash
npm run dev
```

Open http://localhost:3000 and scroll past the hero. Expected: either a live card with thumbnail (if KiliraTV is live) or the "Hors live" message.

- [ ] **Step 4: Commit**

```bash
git add components/home/LiveStatus.tsx app/page.tsx
git commit -m "feat: add real-time Twitch live status section"
```

---

## Task 8: Homepage — StreamPlanning

**Files:**
- Create: `components/home/StreamPlanning.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create StreamPlanning component**

Create `components/home/StreamPlanning.tsx`:
```tsx
'use client'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'

const SCHEDULE = [
  { day: 'Mercredi', time: '21h00', type: 'Gaming Horreur' },
  { day: 'Vendredi', time: '21h00', type: 'Gaming Horreur' },
  { day: 'Samedi', time: '22h00', type: 'Gaming Horreur' },
]

export function StreamPlanning() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-display text-4xl text-text-primary mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Planning des streams
        </motion.h2>
        <p className="text-text-secondary text-sm mb-10">Rejoins Kilira en direct sur Twitch</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SCHEDULE.map(({ day, time, type }, i) => (
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="p-6 hover:border-accent-red/30 transition-colors duration-300">
                <p className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-3">{type}</p>
                <p className="font-display text-2xl text-text-primary mb-1">{day}</p>
                <p className="text-accent-red font-mono text-lg">{time}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add to homepage**

Modify `app/page.tsx`:
```tsx
import { HeroSection } from '@/components/home/HeroSection'
import { LiveStatus } from '@/components/home/LiveStatus'
import { StreamPlanning } from '@/components/home/StreamPlanning'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LiveStatus />
      <StreamPlanning />
    </>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/home/StreamPlanning.tsx app/page.tsx
git commit -m "feat: add stream planning section with 3 schedule cards"
```

---

## Task 9: Homepage — VideoGrid

**Files:**
- Create: `components/home/VideoGrid.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create VideoGrid component**

Create `components/home/VideoGrid.tsx`:
```tsx
'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import type { YoutubeVideo } from '@/lib/types'

export function VideoGrid() {
  const [videos, setVideos] = useState<YoutubeVideo[]>([])

  useEffect(() => {
    fetch('/api/youtube')
      .then((r) => r.json())
      .then(setVideos)
      .catch(() => {})
  }, [])

  if (videos.length === 0) return null

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-display text-4xl text-text-primary mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Dernières vidéos
        </motion.h2>
        <p className="text-text-secondary text-sm mb-10">Retrouve toutes les aventures sur YouTube</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <Link href={video.url} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative overflow-hidden rounded-sm aspect-video mb-3">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-bg-primary/20 group-hover:bg-transparent transition-colors duration-300" />
                </div>
                <p className="text-text-primary text-sm font-medium line-clamp-2 group-hover:text-accent-red transition-colors duration-200">
                  {video.title}
                </p>
                <p className="text-text-secondary text-xs mt-1 font-mono">
                  {new Date(video.publishedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add to homepage**

Modify `app/page.tsx`:
```tsx
import { HeroSection } from '@/components/home/HeroSection'
import { LiveStatus } from '@/components/home/LiveStatus'
import { StreamPlanning } from '@/components/home/StreamPlanning'
import { VideoGrid } from '@/components/home/VideoGrid'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LiveStatus />
      <StreamPlanning />
      <VideoGrid />
    </>
  )
}
```

- [ ] **Step 3: Verify real videos appear**

```bash
npm run dev
```

Open http://localhost:3000 and scroll to videos section. Expected: 6 real YouTube video thumbnails from Kilira Cooper's channel.

- [ ] **Step 4: Commit**

```bash
git add components/home/VideoGrid.tsx app/page.tsx
git commit -m "feat: add YouTube video grid with real API data"
```

---

## Task 10: Homepage — GameShowcase & SocialLinks

**Files:**
- Create: `components/home/GameShowcase.tsx`
- Create: `components/home/SocialLinks.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create GameShowcase with placeholder data**

Create `components/home/GameShowcase.tsx`:
```tsx
'use client'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'

const GAMES = [
  { name: 'Baby in Yellow', category: 'Horreur · Indé', color: '#8B0E1A' },
  { name: 'Poppy Playtime', category: 'Horreur · Action', color: '#3C1F4D' },
  { name: 'Garten of Banban', category: 'Horreur · Puzzle', color: '#1A0A0A' },
  { name: 'Roadside Research', category: 'Investigation', color: '#0A0A1A' },
  { name: 'Doors', category: 'Horreur · Survival', color: '#1A1A0A' },
]

export function GameShowcase() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-display text-4xl text-text-primary mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          L&apos;univers de Kilira
        </motion.h2>
        <p className="text-text-secondary text-sm mb-10">Les jeux qui ont marqué le canal</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {GAMES.map(({ name, category, color }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Card className="p-5 aspect-[3/4] flex flex-col justify-end hover:border-white/15 transition-colors duration-300 cursor-pointer"
                style={{ background: `linear-gradient(to bottom, ${color}33, #15100F)` }}>
                <p className="text-text-primary text-sm font-medium leading-tight mb-1">{name}</p>
                <p className="text-text-secondary text-xs font-mono">{category}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create SocialLinks**

Create `components/home/SocialLinks.tsx`:
```tsx
'use client'
import { motion } from 'framer-motion'

const SOCIALS = [
  { name: 'YouTube', url: 'https://www.youtube.com/@KiliraCooper', followers: '1,25M abonnés' },
  { name: 'Twitch', url: 'https://www.twitch.tv/KiliraTV', followers: '142K followers' },
  { name: 'Instagram', url: 'https://www.instagram.com/kilira', followers: '75K abonnés' },
  { name: 'X', url: 'https://twitter.com/Kilira_CooperYT', followers: '' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@kilirayt', followers: '' },
]

export function SocialLinks() {
  return (
    <section className="py-16 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-display text-4xl text-text-primary mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Retrouve Kilira partout
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4">
          {SOCIALS.map(({ name, url, followers }, i) => (
            <motion.a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 px-8 py-4 border border-white/5 hover:border-white/20 transition-colors duration-300 rounded-sm min-w-[120px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <span className="text-text-primary font-medium">{name}</span>
              {followers && <span className="text-text-secondary text-xs font-mono">{followers}</span>}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Complete the homepage**

Replace `app/page.tsx`:
```tsx
import { HeroSection } from '@/components/home/HeroSection'
import { LiveStatus } from '@/components/home/LiveStatus'
import { StreamPlanning } from '@/components/home/StreamPlanning'
import { VideoGrid } from '@/components/home/VideoGrid'
import { GameShowcase } from '@/components/home/GameShowcase'
import { SocialLinks } from '@/components/home/SocialLinks'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LiveStatus />
      <StreamPlanning />
      <VideoGrid />
      <GameShowcase />
      <SocialLinks />
    </>
  )
}
```

- [ ] **Step 4: Verify full homepage**

```bash
npm run dev
```

Open http://localhost:3000. Scroll through all sections. Expected: Hero → Live → Planning → Videos → Games → Socials → Footer. All sections visible, no console errors.

- [ ] **Step 5: Commit**

```bash
git add components/home/ app/page.tsx
git commit -m "feat: complete homepage with game showcase and social links"
```

---

## Task 11: Page /lives

**Files:**
- Create: `app/lives/page.tsx`

- [ ] **Step 1: Create /lives page**

Create `app/lives/page.tsx`:
```tsx
'use client'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const SCHEDULE = [
  { day: 'Mercredi', time: '21h00', description: 'Gaming horreur — jeux indés et nouvelles sorties' },
  { day: 'Vendredi', time: '21h00', description: 'Gaming horreur — suites de séries en cours' },
  { day: 'Samedi', time: '22h00', description: 'Gaming horreur — découvertes et suggestions du chat' },
]

const PLACEHOLDER_REPLAYS = Array.from({ length: 4 }, (_, i) => ({
  id: i,
  title: 'Replay à venir',
  duration: '2h30',
}))

export default function LivesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-4">Programme</p>
        <h1 className="font-display text-6xl text-text-primary mb-4">Lives</h1>
        <p className="text-text-secondary text-lg mb-16 max-w-xl">
          Kilira stream en direct trois fois par semaine. Rejoins-la sur Twitch.
        </p>
      </motion.div>

      <section className="mb-20">
        <h2 className="font-display text-3xl text-text-primary mb-8">Planning hebdomadaire</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SCHEDULE.map(({ day, time, description }, i) => (
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="p-6 h-full">
                <p className="font-display text-2xl text-text-primary mb-1">{day}</p>
                <p className="text-accent-red font-mono text-xl mb-4">{time}</p>
                <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="font-display text-3xl text-text-primary mb-8">Derniers replays</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLACEHOLDER_REPLAYS.map(({ id, title, duration }) => (
            <Card key={id} className="aspect-video flex flex-col justify-end p-4">
              <p className="text-text-secondary text-xs font-mono mb-1">{duration}</p>
              <p className="text-text-primary text-sm">{title}</p>
            </Card>
          ))}
        </div>
      </section>

      <div className="text-center">
        <Button href="https://www.twitch.tv/KiliraTV" variant="primary">
          Suivre sur Twitch
        </Button>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify page renders**

Open http://localhost:3000/lives. Expected: page title, 3 schedule cards, 4 placeholder replay cards, Twitch CTA.

- [ ] **Step 3: Commit**

```bash
git add app/lives/
git commit -m "feat: add /lives page with schedule and replay placeholder"
```

---

## Task 12: Page /videos

**Files:**
- Create: `app/videos/page.tsx`

- [ ] **Step 1: Create /videos page**

Create `app/videos/page.tsx`:
```tsx
'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const CATEGORIES = ['Tous', 'Baby in Yellow', 'Poppy Playtime', 'Garten of Banban', 'Roadside Research']
const PLACEHOLDER_VIDEOS = Array.from({ length: 8 }, (_, i) => ({ id: i, title: 'Vidéo à venir', category: CATEGORIES[1 + (i % 4)] }))

export default function VideosPage() {
  const [active, setActive] = useState('Tous')

  const filtered = active === 'Tous'
    ? PLACEHOLDER_VIDEOS
    : PLACEHOLDER_VIDEOS.filter((v) => v.category === active)

  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-4">Contenu</p>
        <h1 className="font-display text-6xl text-text-primary mb-4">Vidéos</h1>
        <p className="text-text-secondary text-lg mb-12 max-w-xl">
          Toutes les aventures horrifiques, classées par univers.
        </p>
      </motion.div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 text-sm font-mono transition-colors duration-200 border rounded-sm ${
              active === cat
                ? 'border-accent-red text-text-primary bg-accent-red/10'
                : 'border-white/10 text-text-secondary hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        {filtered.map(({ id, title, category }) => (
          <motion.div
            key={id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="aspect-video flex flex-col justify-end p-4 hover:border-white/15 transition-colors">
              <p className="text-text-secondary text-xs font-mono mb-1">{category}</p>
              <p className="text-text-primary text-sm">{title}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Button href="https://www.youtube.com/@KiliraCooper" variant="primary">
          Voir toutes les vidéos sur YouTube
        </Button>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify page renders and filter works**

Open http://localhost:3000/videos. Click the filter tabs — expected: grid updates to show only the selected category.

- [ ] **Step 3: Commit**

```bash
git add app/videos/
git commit -m "feat: add /videos page with category filter"
```

---

## Task 13: Page /univers

**Files:**
- Create: `app/univers/page.tsx`

- [ ] **Step 1: Create /univers page**

Create `app/univers/page.tsx`:
```tsx
'use client'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

const GAMES = [
  {
    name: 'Baby in Yellow',
    tagline: 'Garder un bébé ne devrait pas être si effrayant…',
    description: "Un bébé mystérieux, une nuit de babysitting qui tourne mal. Kilira affronte l'inexplicable dans cet indé culte.",
    accentColor: '#8B0E1A',
    playlistUrl: 'https://www.youtube.com/@KiliraCooper',
  },
  {
    name: 'Poppy Playtime',
    tagline: "L'usine de jouets qui ne dort jamais.",
    description: "Des jouets abandonnés, des couloirs sans fin et Huggy Wuggy en embuscade. La série la plus suivie du canal.",
    accentColor: '#4A0E8B',
    playlistUrl: 'https://www.youtube.com/@KiliraCooper',
  },
  {
    name: 'Garten of Banban',
    tagline: "Un jardin d'enfants hanté par l'étrange.",
    description: "Banban et ses amis gardent un secret. Kilira le découvre épisode après épisode.",
    accentColor: '#0E4A8B',
    playlistUrl: 'https://www.youtube.com/@KiliraCooper',
  },
  {
    name: 'Roadside Research',
    tagline: "Les mystères de la route.",
    description: "Investigation paranormale au bord des routes américaines. Une série qui mêle enquête et horreur.",
    accentColor: '#3C1F4D',
    playlistUrl: 'https://www.youtube.com/@KiliraCooper',
  },
  {
    name: 'Doors',
    tagline: "Chaque porte cache quelque chose.",
    description: "Survie et suspense dans un hôtel labyrinthique peuplé d'entités. Un défi permanent.",
    accentColor: '#1A0A0A',
    playlistUrl: 'https://www.youtube.com/@KiliraCooper',
  },
]

export default function UniversPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-4">Jeux phares</p>
        <h1 className="font-display text-6xl text-text-primary mb-4">L&apos;univers de Kilira</h1>
        <p className="text-text-secondary text-lg mb-16 max-w-xl">
          Les séries qui définissent le canal. Plonge dans chaque univers.
        </p>
      </motion.div>

      <div className="flex flex-col gap-px border border-white/5">
        {GAMES.map(({ name, tagline, description, accentColor, playlistUrl }, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group flex flex-col sm:flex-row items-start sm:items-center gap-6 p-8 border-b border-white/5 hover:bg-bg-secondary transition-colors duration-300"
          >
            <div
              className="w-1 self-stretch rounded-full flex-shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <div className="flex-1">
              <h2 className="font-display text-2xl text-text-primary mb-1">{name}</h2>
              <p className="text-text-secondary text-sm italic mb-3">{tagline}</p>
              <p className="text-text-secondary text-sm leading-relaxed max-w-xl">{description}</p>
            </div>
            <Button href={playlistUrl} variant="outline" className="flex-shrink-0 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Voir la playlist
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify page renders**

Open http://localhost:3000/univers. Expected: 5 game rows with accent color bar, hover reveals playlist button.

- [ ] **Step 3: Commit**

```bash
git add app/univers/
git commit -m "feat: add /univers page with 5 game entries"
```

---

## Task 14: Page /partenaires

**Files:**
- Create: `app/partenaires/page.tsx`

- [ ] **Step 1: Create /partenaires page**

Create `app/partenaires/page.tsx`:
```tsx
'use client'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const STATS = [
  { platform: 'YouTube', value: '1,25M', label: 'abonnés' },
  { platform: 'Twitch', value: '142K', label: 'followers' },
  { platform: 'Instagram', value: '75K', label: 'abonnés' },
]

const FORMATS = [
  { title: 'Placement produit', description: 'Intégration naturelle du produit dans un stream ou une vidéo.' },
  { title: 'Sponsoring vidéo', description: 'Segment dédié en début ou milieu de vidéo YouTube.' },
  { title: 'Vidéo dédiée', description: 'Contenu entier consacré à la marque ou au produit.' },
  { title: 'Code promo', description: 'Code affilié mis en avant sur toutes les plateformes.' },
]

export default function PartenairesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-4">Collaborations</p>
        <h1 className="font-display text-6xl text-text-primary mb-4">Partenaires</h1>
        <p className="text-text-secondary text-lg mb-16 max-w-xl">
          Kilira crée du contenu horreur depuis 2013. Une audience fidèle, engagée, et passionnée.
        </p>
      </motion.div>

      {/* Stats */}
      <section className="mb-20">
        <h2 className="font-display text-3xl text-text-primary mb-8">Audience</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STATS.map(({ platform, value, label }, i) => (
            <motion.div
              key={platform}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="p-8 text-center">
                <p className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-3">{platform}</p>
                <p className="font-display text-5xl text-text-primary mb-1">{value}</p>
                <p className="text-text-secondary text-sm">{label}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Formats */}
      <section className="mb-20">
        <h2 className="font-display text-3xl text-text-primary mb-8">Formats de collaboration</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FORMATS.map(({ title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card className="p-6 hover:border-accent-purple/40 transition-colors duration-300">
                <h3 className="text-text-primary font-medium mb-2">{title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact form (non-functional placeholder) */}
      <section className="mb-16">
        <h2 className="font-display text-3xl text-text-primary mb-8">Contact pro</h2>
        <Card className="p-8 max-w-2xl">
          <div className="flex flex-col gap-4">
            {[
              { label: 'Nom / Société', placeholder: 'Votre nom ou entreprise' },
              { label: 'Email', placeholder: 'contact@entreprise.com' },
              { label: 'Budget estimé', placeholder: 'Ex : 500–2000 €' },
            ].map(({ label, placeholder }) => (
              <div key={label}>
                <label className="text-text-secondary text-xs font-mono tracking-widest uppercase block mb-2">{label}</label>
                <input
                  type="text"
                  placeholder={placeholder}
                  className="w-full bg-bg-primary border border-white/10 text-text-primary px-4 py-3 text-sm placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-red/50 transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="text-text-secondary text-xs font-mono tracking-widest uppercase block mb-2">Message</label>
              <textarea
                rows={4}
                placeholder="Décrivez votre projet de collaboration…"
                className="w-full bg-bg-primary border border-white/10 text-text-primary px-4 py-3 text-sm placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-red/50 transition-colors resize-none"
              />
            </div>
            <Button variant="primary" className="self-start" disabled>
              Envoyer (disponible bientôt)
            </Button>
          </div>
        </Card>
      </section>

      {/* Kit media CTA */}
      <div className="border border-white/5 p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-text-primary font-medium mb-1">Kit média</p>
          <p className="text-text-secondary text-sm">Chiffres détaillés, démographie, exemples de collaborations passées.</p>
        </div>
        <Button variant="outline" disabled>
          Télécharger le kit (bientôt)
        </Button>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify page renders**

Open http://localhost:3000/partenaires. Expected: stats, 4 format cards, contact form (disabled), kit media CTA (disabled).

- [ ] **Step 3: Commit**

```bash
git add app/partenaires/
git commit -m "feat: add /partenaires page with stats, formats, and placeholder contact form"
```

---

## Task 15: Polish — Animations, Accessibility & Mobile

**Files:**
- Modify: `app/layout.tsx` (Lenis smooth scroll)
- Review all pages for mobile rendering

- [ ] **Step 1: Add Lenis smooth scroll**

Le root layout ne peut pas être un Client Component (il exporte des métadonnées). On crée un wrapper dédié.

Create `components/layout/SmoothScroll.tsx`:
```tsx
'use client'
import { ReactLenis } from '@lenis/react'

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2 }}>
      {children}
    </ReactLenis>
  )
}
```

Wrap body in `app/layout.tsx`:
```tsx
import { SmoothScroll } from '@/components/layout/SmoothScroll'
// ...
<body ...>
  <SmoothScroll>
    <Header />
    <main className="pt-14">{children}</main>
    <Footer />
  </SmoothScroll>
</body>
```

- [ ] **Step 2: Add page transitions**

Create `components/layout/PageTransition.tsx`:
```tsx
'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
```

Wrap `{children}` in the layout's `<main>` with `<PageTransition>`.

- [ ] **Step 3: Run Lighthouse audit**

```bash
npm run build && npm start
```

Open Chrome DevTools → Lighthouse → run audit on http://localhost:3000.

Target: Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 90.

Common fixes if below target:
- Add `loading="lazy"` to all `<img>` tags not in the viewport
- Add `alt` to all images
- Ensure all interactive elements have accessible labels
- Add `width` and `height` to images to prevent layout shift

- [ ] **Step 4: Test mobile rendering**

Open Chrome DevTools → Toggle device toolbar → test at:
- 320px (iPhone SE)
- 375px (iPhone 14)
- 768px (iPad)

Check each of the 5 pages. Fix any overflow or unreadable text.

- [ ] **Step 5: Final all-tests run**

```bash
npx jest --no-coverage
```

Expected: all tests pass.

- [ ] **Step 6: Commit**

```bash
git add .
git commit -m "feat: add smooth scroll, page transitions, and polish for Lighthouse"
```

---

## Task 16: Vercel Deployment

**Files:**
- Create: `.gitignore` (ensure `.env.local` is excluded)

- [ ] **Step 1: Verify .gitignore**

`.env.local` must be in `.gitignore` (Next.js adds it by default). Confirm:
```bash
cat .gitignore | grep env.local
```

Expected: `.env.local` appears.

- [ ] **Step 2: Push to GitHub**

```bash
git remote add origin https://github.com/<your-username>/kilira-cooper.git
git branch -M main
git push -u origin main
```

- [ ] **Step 3: Deploy to Vercel**

Go to https://vercel.com/new → import the GitHub repo.

Add environment variables in Vercel dashboard (Settings → Environment Variables):
```
TWITCH_CLIENT_ID
TWITCH_CLIENT_SECRET
TWITCH_CHANNEL_LOGIN=KiliraTV
YOUTUBE_API_KEY
KILIRA_YOUTUBE_CHANNEL_ID
```

Click Deploy.

- [ ] **Step 4: Verify production URL**

Open the Vercel URL (ex: `https://kilira-cooper.vercel.app`).

Checklist:
- [ ] Homepage loads with dark theme
- [ ] Twitch status returns (live or hors live)
- [ ] 6 YouTube videos visible
- [ ] Navigation between all 5 pages works
- [ ] No console errors
- [ ] Renders correctly on mobile

- [ ] **Step 5: Final commit**

```bash
git add .
git commit -m "chore: ready for demo — Vercel deployment complete"
git push
```

---

## Checklist de livraison finale

- [ ] URL Vercel publique accessible sans authentification
- [ ] Statut live Twitch fonctionnel (`/api/twitch` répond)
- [ ] 6 vraies vidéos YouTube affichées (`/api/youtube` répond)
- [ ] Les 5 pages naviguent sans erreur 404
- [ ] Rendu mobile correct (320px minimum)
- [ ] Lighthouse ≥ 90 sur tous les axes
- [ ] Aucun son automatique
- [ ] Tous les tests Jest passent
- [ ] `.env.local` absent du dépôt Git
