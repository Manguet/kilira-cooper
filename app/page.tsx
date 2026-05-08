import { HeroSection } from '@/components/home/HeroSection'
import { LiveStatus } from '@/components/home/LiveStatus'
import { StreamPlanning } from '@/components/home/StreamPlanning'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LiveStatus />
      <StreamPlanning />
    </>
  )
}
