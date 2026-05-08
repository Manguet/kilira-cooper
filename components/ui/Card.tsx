interface CardProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export function Card({ children, className = '', style }: CardProps) {
  return (
    <div className={`bg-bg-secondary border border-white/5 rounded-sm ${className}`} style={style}>
      {children}
    </div>
  )
}
