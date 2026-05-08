'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { TiltCard } from '@/components/ui/TiltCard'
import type { YoutubeVideo } from '@/lib/types'

export function VideoGrid() {
  const [videos, setVideos] = useState<YoutubeVideo[] | null>(null)

  useEffect(() => {
    fetch('/api/youtube')
      .then((r) => r.json())
      .then(setVideos)
      .catch(() => {})
  }, [])

  if (!videos || videos.length === 0) return null

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-display text-4xl text-text-primary mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Dernières vidéos
        </motion.h2>
        <p className="text-text-secondary text-sm mb-10">Retrouve toutes les aventures sur YouTube</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <TiltCard>
              <Link href={video.url} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative overflow-hidden rounded-sm aspect-video mb-3">
                  {video.thumbnailUrl ? (
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-bg-secondary" />
                  )}
                  <div className="absolute inset-0 bg-bg-primary/20 group-hover:bg-transparent transition-colors duration-300" />
                </div>
                <p className="text-text-primary text-sm font-medium line-clamp-2 group-hover:text-accent-red transition-colors duration-200">
                  {video.title}
                </p>
                <p className="text-text-secondary text-xs mt-1 font-mono">
                  {new Date(video.publishedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
