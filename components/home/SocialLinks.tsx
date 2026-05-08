'use client'
import { motion } from 'framer-motion'

const SOCIALS = [
  { name: 'YouTube', url: 'https://www.youtube.com/@KiliraCooper', followers: '1,25M abonnés' },
  { name: 'Twitch', url: 'https://www.twitch.tv/KiliraTV', followers: '142K followers' },
  { name: 'Instagram', url: 'https://www.instagram.com/kilira', followers: '75K abonnés' },
  { name: 'X', url: 'https://twitter.com/Kilira_CooperYT', followers: '' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@kilirayt', followers: '' },
]

export function SocialLinks() {
  return (
    <section className="py-16 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-display text-4xl text-text-primary mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Retrouve Kilira partout
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4">
          {SOCIALS.map(({ name, url, followers }, i) => (
            <motion.a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 px-8 py-4 border border-white/5 hover:border-white/20 transition-colors duration-300 rounded-sm min-w-[120px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <span className="text-text-primary font-medium">{name}</span>
              {followers && <span className="text-text-secondary text-xs font-mono">{followers}</span>}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
