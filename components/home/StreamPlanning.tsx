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
          viewport={{ once: false, amount: 0.1 }}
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
              viewport={{ once: false, amount: 0.1 }}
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
