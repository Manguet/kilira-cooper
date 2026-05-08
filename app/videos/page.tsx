'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { TiltCard } from '@/components/ui/TiltCard'
import { RevealText } from '@/components/ui/RevealText'
import type { YoutubeVideo } from '@/lib/types'

const CATEGORIES: { label: string; query: string | null }[] = [
  { label: 'Tous', query: null },
  { label: 'Baby in Yellow', query: 'Baby in Yellow' },
  { label: 'Poppy Playtime', query: 'Poppy Playtime' },
  { label: 'Garten of Banban', query: 'Garten of Banban' },
  { label: 'Roadside Research', query: 'Roadside Research' },
]

function VideoSkeleton() {
  return (
    <div className="space-y-3">
      <div className="aspect-video bg-bg-secondary animate-pulse rounded-sm" />
      <div className="h-3 bg-bg-secondary animate-pulse rounded-sm w-3/4" />
      <div className="h-3 bg-bg-secondary animate-pulse rounded-sm w-1/2" />
    </div>
  )
}

export default function VideosPage() {
  const [active, setActive] = useState(CATEGORIES[0])
  const [videos, setVideos] = useState<YoutubeVideo[] | null>(null)

  useEffect(() => {
    setVideos(null)
    const url = active.query
      ? `/api/youtube?q=${encodeURIComponent(active.query)}&maxResults=12`
      : '/api/youtube?maxResults=12'

    fetch(url)
      .then((r) => r.json())
      .then(setVideos)
      .catch(() => setVideos([]))
  }, [active])

  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <div>
        <motion.p
          className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Contenu
        </motion.p>
        <h1 className="font-display text-6xl text-text-primary mb-4">
          <RevealText text="Vidéos" delay={0.25} />
        </h1>
        <motion.p
          className="text-text-secondary text-lg mb-12 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
        >
          Toutes les aventures horrifiques, classées par univers.
        </motion.p>
      </div>

      {/* Onglets de filtrage */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.label}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 text-sm font-mono transition-colors duration-200 border rounded-sm ${
              active.label === cat.label
                ? 'border-accent-red text-text-primary bg-accent-red/10'
                : 'border-white/10 text-text-secondary hover:border-white/20'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grille vidéos */}
      {videos === null && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {Array.from({ length: 8 }).map((_, i) => (
            <VideoSkeleton key={i} />
          ))}
        </div>
      )}

      {videos !== null && videos.length === 0 && (
        <p className="text-text-secondary text-sm font-mono mb-16">
          Aucune vidéo trouvée pour cette catégorie.
        </p>
      )}

      {videos !== null && videos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              className="relative"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <TiltCard>
              <Link href={video.url} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative overflow-hidden rounded-sm aspect-video mb-3 bg-bg-secondary">
                  {video.thumbnailUrl ? (
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-text-secondary/30 text-xs font-mono">YouTube</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-bg-primary/20 group-hover:bg-transparent transition-colors duration-300" />
                </div>
                <p className="text-text-primary text-sm font-medium line-clamp-2 group-hover:text-accent-red transition-colors duration-200">
                  {video.title}
                </p>
                <p className="text-text-secondary text-xs font-mono mt-1">
                  {new Date(video.publishedAt).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      )}

      <div className="text-center">
        <Button href="https://www.youtube.com/@KiliraCooper" variant="primary">
          Voir toutes les vidéos sur YouTube
        </Button>
      </div>
    </div>
  )
}
