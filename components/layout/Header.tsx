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
