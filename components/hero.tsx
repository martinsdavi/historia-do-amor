import Image from "next/image"
import { Heart } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center pt-16">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 to-background z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* EDITAR: Adicione a foto do casal aqui */}
          <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-8 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
            <Image src="/arvore.jpeg" alt="Foto do casal" fill className="object-cover" priority />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Bem-vindo(a) à
            <br />
            <span className="text-primary">Nossa História</span>
            <Heart className="inline-block w-12 h-12 md:w-16 md:h-16 ml-2 text-primary fill-primary pulse-heart" />
          </h1>

          {/* EDITAR: Personalize a mensagem de boas-vindas */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty leading-relaxed">
            Este é o nosso espaço especial, onde cada memória, cada música e cada momento juntos ganham vida. Uma
            jornada de amor, carinho e cumplicidade.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#music-player"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
            >
               Ouça com amor
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
