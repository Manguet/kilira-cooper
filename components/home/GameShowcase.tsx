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
          viewport={{ once: false, amount: 0.1 }}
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
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Card
                className="p-5 aspect-[3/4] flex flex-col justify-end hover:border-white/15 transition-colors duration-300 cursor-pointer"
                style={{ background: `linear-gradient(to bottom, ${color}33, #15100F)` }}
              >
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
