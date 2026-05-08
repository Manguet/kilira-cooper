'use client'
import { useEffect, useRef } from 'react'

/**
 * LightningOverlay — éclair aléatoire toutes les 5-12 secondes.
 * Triple flash pour plus de présence.
 */
export function LightningOverlay() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>

    function flash() {
      const el = ref.current
      if (!el) return

      // Flash 1 — principal
      el.style.transition = 'opacity 0.03s ease-in'
      el.style.opacity = '0.28'

      setTimeout(() => {
        el.style.transition = 'opacity 0.06s ease-out'
        el.style.opacity = '0'

        // Flash 2 — rebond
        setTimeout(() => {
          el.style.transition = 'opacity 0.03s ease-in'
          el.style.opacity = '0.18'

          setTimeout(() => {
            el.style.transition = 'opacity 0.05s ease-out'
            el.style.opacity = '0'

            // Flash 3 — écho lointain
            setTimeout(() => {
              el.style.transition = 'opacity 0.02s ease-in'
              el.style.opacity = '0.1'

              setTimeout(() => {
                el.style.transition = 'opacity 0.1s ease-out'
                el.style.opacity = '0'

                // Prochain orage dans 5-12 secondes
                const next = 5000 + Math.random() * 7000
                timeout = setTimeout(flash, next)
              }, 50)
            }, 80)
          }, 55)
        }, 75)
      }, 65)
    }

    // Premier éclair après 2-4 secondes
    timeout = setTimeout(flash, 2000 + Math.random() * 2000)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="fixed inset-0 pointer-events-none z-[9996] bg-white"
    />
  )
}
