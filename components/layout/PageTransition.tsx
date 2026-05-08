'use client'
import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'

// AnimatePresence + mode="wait" est incompatible avec les Server Components
// d'App Router : le wrapper reste bloqué à opacity:0 indéfiniment.
// On anime uniquement l'entrée (pas la sortie) pour éviter ce blocage.
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
