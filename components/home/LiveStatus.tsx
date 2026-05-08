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
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          {status.isLive ? (
            <div className="border border-accent-red/30 bg-accent-red/5 rounded-sm p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {status.thumbnailUrl && (
                <img
                  src={status.thumbnailUrl}
                  alt="Stream en cours"
                  loading="eager"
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
