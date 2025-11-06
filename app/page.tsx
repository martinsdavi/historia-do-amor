import { Hero } from "@/components/hero"
import { MusicPlayer } from "@/components/music-player"
import { WelcomeSection } from "@/components/welcome-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <WelcomeSection />
      <MusicPlayer />
    </main>
  )
}
