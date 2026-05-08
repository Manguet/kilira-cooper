'use client'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { RevealText } from '@/components/ui/RevealText'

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
      <div>
        <motion.p
          className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Jeux phares
        </motion.p>
        <h1 className="font-display text-6xl text-text-primary mb-4">
          <RevealText text="L'univers de Kilira" delay={0.25} stagger={0.035} />
        </h1>
        <motion.p
          className="text-text-secondary text-lg mb-16 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          Les séries qui définissent le canal. Plonge dans chaque univers.
        </motion.p>
      </div>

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
