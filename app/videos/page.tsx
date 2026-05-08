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
