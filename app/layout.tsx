import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, JetBrains_Mono } from 'next/font/google'
import '@/styles/globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { PageTransition } from '@/components/layout/PageTransition'
import { GrainOverlay } from '@/components/ui/GrainOverlay'
import { LightningOverlay } from '@/components/ui/LightningOverlay'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-display',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Kilira Cooper — Vendeuse de Cauchemar',
  description: 'Streams horreur, gaming et frissons garantis.',
  openGraph: {
    title: 'Kilira Cooper',
    description: 'Vendeuse de Cauchemar sur internet',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-bg-primary text-text-primary font-body antialiased">
        <GrainOverlay />
        <LightningOverlay />
        <SmoothScroll>
          <Header />
          <main className="pt-14">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}
