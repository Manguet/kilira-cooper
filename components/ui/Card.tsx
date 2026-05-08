interface CardProps {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-bg-secondary border border-white/5 rounded-sm ${className}`}>
      {children}
    </div>
  )
}
