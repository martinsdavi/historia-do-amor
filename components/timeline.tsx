import Image from "next/image"
import { Heart } from "lucide-react"

// EDITAR: Adicione os momentos especiais do relacionamento
const moments = [
  {
    id: 1,
    date: "05 de Dezembro de 2022",
    title: "Te pedi em casamento",
    description: "O dia em que tudo começou. Você achando que era só mais uma brincadeira, de eu pegando seu anel, e fingindo, mas ALI, já estava orando por você.",
    image: "/5-dezembro.jpeg",
  },
  {
    id: 2,
    date: "10 de Dezembro de 2022",
    title: "Nosso primeiro 'encontro'",
    description: "Cpmemos juntos uma coisa que você AMA, 'pizza'.",
    image: "/picza.jpeg",
  },
  {
    id: 3,
    date: "14 de Dezembro de 2022",
    title: "Primeiro GCEU juntos de fato",
    description: "Um lugar que marcou o início da nossa jornada, e experiência com Deus.",
    image: "/gceu.jpeg",
  },
  {
    id: 4,
    date: "12 de Junho de 2023",
    title: "FINALMENTE VEIO A ALIANÇA",
    description: "Primeiro te entreguei o buquê, e a noite depois do cinema, a aliança de prata.",
    image: "/namorados.jpeg",
  },
  {
    id: 5,
    date: "03 de Agosto de 2024",
    title: "O Pedido",
    description: "O dia mais especial das nossas vidas. Você disse sim! ",
    image: "/noivado.jpeg",
  },
]

export function Timeline() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

        {/* Timeline Items */}
        <div className="space-y-12">
          {moments.map((moment, index) => (
            <div
              key={moment.id}
              className={`relative flex flex-col md:flex-row gap-8 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Heart Icon */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center z-10 shadow-lg">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>

              {/* Content */}
              <div className={`flex-1 ml-20 md:ml-0 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow">
                  <div className="relative h-64 w-full">
                    <Image src={moment.image || "/placeholder.svg"} alt={moment.title} fill className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-primary font-semibold mb-2">{moment.date}</p>
                    <h3 className="text-xl font-bold mb-3">{moment.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-pretty">{moment.description}</p>
                  </div>
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block flex-1" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
