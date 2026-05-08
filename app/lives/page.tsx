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
