/**
 * GrainOverlay — superposition fixe grain de film + vignette
 * Positionné au-dessus du contenu (pointer-events: none)
 */
export function GrainOverlay() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <div className="vignette-overlay" aria-hidden="true" />
    </>
  )
}
