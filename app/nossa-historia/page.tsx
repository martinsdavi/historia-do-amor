import { Timeline } from "@/components/timeline"

export default function NossaHistoriaPage() {
  return (
    <main className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">Nossa História 💕</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
          Cada momento juntos é uma página especial na história do nosso amor
        </p>
        <Timeline />
      </div>
    </main>
  )
}
