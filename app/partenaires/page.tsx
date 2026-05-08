'use client'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { RevealText } from '@/components/ui/RevealText'

const STATS = [
  { platform: 'YouTube', value: '1,25M', label: 'abonnés' },
  { platform: 'Twitch', value: '142K', label: 'followers' },
  { platform: 'Instagram', value: '75K', label: 'abonnés' },
]

const FORMATS = [
  { title: 'Placement produit', description: 'Intégration naturelle du produit dans un stream ou une vidéo.' },
  { title: 'Sponsoring vidéo', description: 'Segment dédié en début ou milieu de vidéo YouTube.' },
  { title: 'Vidéo dédiée', description: 'Contenu entier consacré à la marque ou au produit.' },
  { title: 'Code promo', description: 'Code affilié mis en avant sur toutes les plateformes.' },
]

export default function PartenairesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <div>
        <motion.p
          className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Collaborations
        </motion.p>
        <h1 className="font-display text-6xl text-text-primary mb-4">
          <RevealText text="Partenaires" delay={0.25} />
        </h1>
        <motion.p
          className="text-text-secondary text-lg mb-16 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.85 }}
        >
          Kilira crée du contenu horreur depuis 2013. Une audience fidèle, engagée, et passionnée.
        </motion.p>
      </div>

      {/* Stats */}
      <section className="mb-20">
        <h2 className="font-display text-3xl text-text-primary mb-8">Audience</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STATS.map(({ platform, value, label }, i) => (
            <motion.div
              key={platform}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="p-8 text-center">
                <p className="text-text-secondary text-xs font-mono tracking-widest uppercase mb-3">{platform}</p>
                <p className="font-display text-5xl text-text-primary mb-1">{value}</p>
                <p className="text-text-secondary text-sm">{label}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Formats */}
      <section className="mb-20">
        <h2 className="font-display text-3xl text-text-primary mb-8">Formats de collaboration</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FORMATS.map(({ title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card className="p-6 hover:border-accent-purple/40 transition-colors duration-300">
                <h3 className="text-text-primary font-medium mb-2">{title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact form (non-functional placeholder) */}
      <section className="mb-16">
        <h2 className="font-display text-3xl text-text-primary mb-8">Contact pro</h2>
        <Card className="p-8 max-w-2xl">
          <div className="flex flex-col gap-4">
            {[
              { label: 'Nom / Société', placeholder: 'Votre nom ou entreprise' },
              { label: 'Email', placeholder: 'contact@entreprise.com' },
              { label: 'Budget estimé', placeholder: 'Ex : 500–2000 €' },
            ].map(({ label, placeholder }) => (
              <div key={label}>
                <label className="text-text-secondary text-xs font-mono tracking-widest uppercase block mb-2">{label}</label>
                <input
                  type="text"
                  placeholder={placeholder}
                  className="w-full bg-bg-primary border border-white/10 text-text-primary px-4 py-3 text-sm placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-red/50 transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="text-text-secondary text-xs font-mono tracking-widest uppercase block mb-2">Message</label>
              <textarea
                rows={4}
                placeholder="Décrivez votre projet de collaboration…"
                className="w-full bg-bg-primary border border-white/10 text-text-primary px-4 py-3 text-sm placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-red/50 transition-colors resize-none"
              />
            </div>
            <Button variant="primary" className="self-start" disabled>
              Envoyer (disponible bientôt)
            </Button>
          </div>
        </Card>
      </section>

      {/* Kit media CTA */}
      <div className="border border-white/5 p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-text-primary font-medium mb-1">Kit média</p>
          <p className="text-text-secondary text-sm">Chiffres détaillés, démographie, exemples de collaborations passées.</p>
        </div>
        <Button variant="outline" disabled>
          Télécharger le kit (bientôt)
        </Button>
      </div>
    </div>
  )
}
