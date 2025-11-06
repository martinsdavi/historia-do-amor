"use client"

import { Instagram, Music, ImageIcon, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SocialLinks() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-gradient-to-br from-secondary/30 to-primary/10 rounded-3xl p-8 border border-border">
       

        

        {/* EDITAR: Adicione um botão surpresa com mensagem ou foto aleatória */}
        <div className="mt-8 text-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
            onClick={() => alert("💕 Você é o amor da minha vida! 💕")}
          >
            ✨ Clique para uma Surpresa
          </Button>
        </div>
      </div>
    </div>
  )
}
