import { AboutUs } from "@/components/about-us"
import { SocialLinks } from "@/components/social-links"

export default function SobreNosPage() {
  return (
    <main className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">Sobre os Novios</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
        Um pouco mais sobre cada um de nós
        </p>
        <AboutUs />
        <SocialLinks />
      </div>
    </main>
  )
}
