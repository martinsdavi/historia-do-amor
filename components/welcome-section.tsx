import { Calendar, Heart, Sparkles } from "lucide-react"

export function WelcomeSection() {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* EDITAR: Personalize as informações do relacionamento */}
            <div className="text-center p-6 rounded-2xl bg-secondary/30">
              <Calendar className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold text-lg mb-2">Início</h3>
              <p className="text-muted-foreground text-sm">25 de maio de 2023 (oficial), porque nosso primeiro beijo foi dia 11 de dezembro de 2022 </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-secondary/30">
              <Heart className="w-12 h-12 mx-auto mb-4 text-primary fill-primary" />
              <h3 className="font-semibold text-lg mb-2">Juntos há quase</h3>
              <p className="text-muted-foreground text-sm">4 anos incríveis</p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-secondary/30">
              <Sparkles className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold text-lg mb-2">Momentos</h3>
              <p className="text-muted-foreground text-sm">Infinitos e inesquecíveis</p>
            </div>
          </div>

          {/* EDITAR: Adicione uma mensagem personalizada sobre o casal */}
          <div className="mt-12 text-center">
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              Nossa história começou de forma inesperada e se transformou na maior aventura das nossas vidas. Cada dia
              ao seu lado é um presente, cada risada compartilhada é uma memória guardada no coração. Este espaço é uma
              celebração do nosso amor e de tudo que construímos juntos.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
