'use client'
import { motion } from 'framer-motion'

interface Props {
  text: string
  className?: string
  /** Délai avant le premier caractère (secondes) */
  delay?: number
  /** Délai entre chaque caractère (secondes) */
  stagger?: number
}

/**
 * RevealText — chaque lettre glisse vers le haut depuis un masque invisible.
 * Conçu pour les titres h1 des pages intérieures.
 */
export function RevealText({ text, className = '', delay = 0.2, stagger = 0.045 }: Props) {
  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {text.split('').map((char, i) => (
        <span key={i} className="overflow-hidden inline-block leading-none">
          <motion.span
            className="inline-block"
            initial={{ y: '105%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: 0.55,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
