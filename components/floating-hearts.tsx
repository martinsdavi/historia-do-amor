"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react"

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([])

  useEffect(() => {
    const newHearts = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 15 + Math.random() * 10,
    }))
    setHearts(newHearts)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {hearts.map((heart) => (
        <Heart
          key={heart.id}
          className="floating-heart text-primary/20 fill-primary/20"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            width: "20px",
            height: "20px",
          }}
        />
      ))}
    </div>
  )
}
