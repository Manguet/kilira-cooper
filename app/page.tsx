import { HeroSection } from '@/components/home/HeroSection'
import { LiveStatus } from '@/components/home/LiveStatus'
import { StreamPlanning } from '@/components/home/StreamPlanning'
import { VideoGrid } from '@/components/home/VideoGrid'
import { GameShowcase } from '@/components/home/GameShowcase'
import { SocialLinks } from '@/components/home/SocialLinks'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LiveStatus />
      <StreamPlanning />
      <VideoGrid />
      <GameShowcase />
      <SocialLinks />
    </>
  )
}
