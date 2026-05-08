'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { TiltCard } from '@/components/ui/TiltCard'
import { RevealText } from '@/components/ui/RevealText'
import type { TwitchVod } from '@/lib/types'

const SCHEDULE = [
  { day: 'Mercredi', time: '21h00', description: 'Gaming horreur — jeux indés et nouvelles sorties' },
  { day: 'Vendredi', time: '21h00', description: 'Gaming horreur — suites de séries en cours' },
  { day: 'Samedi', time: '22h00', description: 'Gaming horreur — découvertes et suggestions du chat' },
]

function formatDuration(raw: string): string {
  // Twitch renvoie ex: "3h8m33s", "45m12s", "1h2m"
  return raw.replace('h', 'h ').replace('m', 'm ').replace('s', 's').trim()
}

export default function LivesPage() {
  const [vods, setVods] = useState<TwitchVod[] | null>(null)

  useEffect(() => {
    fetch('/api/twitch/vods')
      .then((r) => r.json())
      .then(setVods)
      .catch(() => setVods([]))
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <div>
        <motion.p
          className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Programme
        </motion.p>
        <h1 className="font-display text-6xl text-text-primary mb-4">
          <RevealText text="Lives" delay={0.25} />
        </h1>
        <motion.p
          className="text-text-secondary text-lg mb-16 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          Kilira stream en direct trois fois par semaine. Rejoins-la sur Twitch.
        </motion.p>
      </div>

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

        {vods === null && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="aspect-video bg-bg-secondary animate-pulse rounded-sm" />
            ))}
          </div>
        )}

        {vods !== null && vods.length === 0 && (
          <p className="text-text-secondary text-sm font-mono">Aucun replay disponible pour l&apos;instant.</p>
        )}

        {vods !== null && vods.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {vods.map((vod, i) => (
              <motion.div
                key={vod.id}
                className="relative"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <TiltCard>
                <Link href={vod.url} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative overflow-hidden rounded-sm aspect-video mb-3 bg-bg-secondary">
                    {vod.thumbnailUrl ? (
                      <img
                        src={vod.thumbnailUrl}
                        alt={vod.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-text-secondary/30 text-xs font-mono">Twitch</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-bg-primary/20 group-hover:bg-transparent transition-colors duration-300" />
                    <span className="absolute bottom-2 right-2 bg-bg-primary/80 text-text-secondary text-xs font-mono px-2 py-0.5 rounded-sm">
                      {formatDuration(vod.duration)}
                    </span>
                  </div>
                  <p className="text-text-primary text-sm font-medium line-clamp-2 group-hover:text-accent-red transition-colors duration-200">
                    {vod.title}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-text-secondary text-xs font-mono">
                      {new Date(vod.publishedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <p className="text-text-secondary text-xs font-mono">
                      {vod.viewCount.toLocaleString('fr-FR')} vues
                    </p>
                  </div>
                </Link>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <div className="text-center">
        <Button href="https://www.twitch.tv/KiliraTV" variant="primary">
          Suivre sur Twitch
        </Button>
      </div>
    </div>
  )
}
