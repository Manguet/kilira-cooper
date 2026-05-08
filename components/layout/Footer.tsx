export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-24">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-text-secondary text-sm">
          © {new Date().getFullYear()} Kilira Cooper — Tous droits réservés
        </p>
        <p className="text-text-secondary/40 text-xs font-mono">
          // les cauchemars ne s&apos;arrêtent jamais vraiment
        </p>
      </div>
    </footer>
  )
}
