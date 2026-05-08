interface Props {
  text: string
  className?: string
}

/**
 * Glitch text — effet décalage RGB + slices aléatoires sur le texte
 * Utilise data-text + ::before/::after (CSS pur, pas de JS)
 */
export function GlitchText({ text, className = '' }: Props) {
  return (
    <span
      className={`glitch-text ${className}`}
      data-text={text}
      aria-label={text}
    >
      {text}
    </span>
  )
}
