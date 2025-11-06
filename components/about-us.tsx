import Image from "next/image"
import { Heart } from "lucide-react"

export function AboutUs() {
  return (
    <div className="max-w-5xl mx-auto mb-16">
      <div className="grid md:grid-cols-2 gap-8">
        {/* EDITAR: Informações sobre a primeira pessoa */}
        <div className="bg-card rounded-3xl overflow-hidden shadow-lg border border-border">
          <div className="relative h-80 w-full">
            <Image src="/davi.jpeg" alt="Foto dele" fill className="object-cover" />
          </div>
          <div className="p-8">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-2xl font-bold">Davi Martins</h3>
              <Heart className="w-6 h-6 text-primary fill-primary" />
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4 text-pretty">
              Apaixonado por tecnologia, música e aventuras. Acredito que os melhores momentos da vida são aqueles
              compartilhados com quem amamos. Cada dia ao seu lado é uma nova descoberta.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-semibold">Hobby favorito:</span> PAIXÃO
              </p>
              <p>
                <span className="font-semibold">Comida preferida:</span> Creme de Milho
              </p>
              <p>
                <span className="font-semibold">Filme favorito:</span> Guardiões da Galáxia
              </p>
            </div>
          </div>
        </div>

        {/* EDITAR: Informações sobre a segunda pessoa */}
        <div className="bg-card rounded-3xl overflow-hidden shadow-lg border border-border">
          <div className="relative h-80 w-full">
            <Image src="/aninha.jpeg" alt="Foto dela" fill className="object-cover" />
          </div>
          <div className="p-8">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-2xl font-bold">Ana Beatriz</h3>
              <Heart className="w-6 h-6 text-primary fill-primary" />
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4 text-pretty">
              Ama Psicologia, natureza e criar memórias especiais. Acredita importância e dá valor aos pequenos gestos do dia a dia.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-semibold">Hobby favorito:</span> AMOR
              </p>
              <p>
                <span className="font-semibold">Comida preferida:</span> Feijão com carne moída e abóbora
              </p>
              <p>
                <span className="font-semibold">Filme favorito: AMOR  </span> 
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
