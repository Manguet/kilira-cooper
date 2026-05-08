'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { GlitchText } from '@/components/ui/GlitchText'

interface Particle {
  width: number
  height: number
  left: string
  top: string
  animX: number
  animY: number
  duration: number
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, () => ({
    width: Math.random() * 300 + 50,
    height: Math.random() * 300 + 50,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animX: Math.random() * 40 - 20,
    animY: Math.random() * 40 - 20,
    duration: Math.random() * 8 + 6,
  }))
}

export function HeroSection() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    setParticles(generateParticles(20))
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      {/* Animated fog/particle background */}
      <div className="absolute inset-0">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-accent-red/5"
            style={{ width: p.width, height: p.height, left: p.left, top: p.top }}
            animate={{
              x: [0, p.animX],
              y: [0, p.animY],
              opacity: [0.03, 0.08, 0.03],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl">
        <motion.p
          className="text-text-secondary text-sm tracking-[0.3em] uppercase mb-6 font-mono"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Vendeuse de Cauchemar sur internet
        </motion.p>

        <motion.h1
          className="font-display text-6xl sm:text-8xl font-light tracking-tight text-text-primary mb-6 leading-none"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <GlitchText text="Kilira" />
          <br />
          <span className="text-accent-red">Cooper</span>
        </motion.h1>

        <motion.p
          className="text-text-secondary text-lg mb-10 max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Streams horreur • gaming • frissons garantis
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Button href="https://www.twitch.tv/KiliraTV" variant="primary">
            Regarder sur Twitch
          </Button>
          <Button href="https://www.youtube.com/@KiliraCooper" variant="outline">
            Chaîne YouTube
          </Button>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-text-secondary/30 mx-auto" />
      </motion.div>
    </section>
  )
}
