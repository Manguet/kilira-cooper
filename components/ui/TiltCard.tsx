'use client'
import { useRef } from 'react'

interface Props {
  children: React.ReactNode
  className?: string
}

export function TiltCard({ children, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transition = 'transform 0.08s ease-out, box-shadow 0.2s ease'
    el.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 7}deg) scale(1.025)`
    el.style.boxShadow = `0 8px 32px rgba(139,14,26,0.45), 0 0 0 1px rgba(139,14,26,0.25)`
    el.style.zIndex = '10'
  }

  function onMouseLeave() {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 0.5s ease-out, box-shadow 0.4s ease'
    el.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg) scale(1)'
    el.style.boxShadow = 'none'
    el.style.zIndex = ''
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`relative p-3 rounded-sm bg-bg-secondary border border-white/5 ${className}`}
    >
      {children}
    </div>
  )
}
