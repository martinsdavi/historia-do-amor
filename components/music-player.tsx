"use client"

import { useState } from "react"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

// EDITAR: Adicione o ID da sua playlist do Spotify
// Para obter o ID: abra a playlist no Spotify > Compartilhar > Copiar link
// O ID é a parte após "playlist/" na URL
//https://open.spotify.com/playlist/6cePP2aV8XUIzeXTy3o273?si=
// Exemplo: https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M
// O ID seria: 37i9dQZF1DXcBWIGoYBM5M
const SPOTIFY_PLAYLIST_ID = "6cePP2aV8XUIzeXTy3o273?si" // Playlist de exemplo: Top 50 Global

// EDITAR: Ou use URIs de músicas individuais do Spotify
// Formato: spotify:track:TRACK_ID
const SPOTIFY_TRACKS = [
  "spotify:track:0tgVpDi06FyKpA1z0VMD4v", // Perfect - Ed Sheeran
  "spotify:track:3U4isOIWM3VvDubwSI3y7a", // All of Me - John Legend
  "spotify:track:6PGoSes0D9eUDeeAafB2As", // Thinking Out Loud - Ed Sheeran
]

export function MusicPlayer() {
  const [viewMode, setViewMode] = useState<"playlist" | "tracks">("playlist")

  return (
    <section id="music-player" className="py-16 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Nossa Trilha Sonora</h2>
          <p className="text-center text-muted-foreground mb-8 text-pretty">
            As músicas que marcaram nossa história de amor
          </p>

          <div className="flex justify-center gap-2 mb-8">
            <Button
              variant={viewMode === "playlist" ? "default" : "outline"}
              onClick={() => setViewMode("playlist")}
              className="rounded-full"
            >
              Playlist Completa
            </Button>
            <Button
              variant={viewMode === "tracks" ? "default" : "outline"}
              onClick={() => setViewMode("tracks")}
              className="rounded-full"
            >
              Músicas Individuais
            </Button>
          </div>

          {viewMode === "playlist" && (
            <div className="bg-card rounded-3xl shadow-2xl overflow-hidden border border-border p-8">
              <div className="relative w-full" style={{ height: "500px" }}>
                <iframe
                  src={`https://open.spotify.com/embed/playlist/${SPOTIFY_PLAYLIST_ID}?utm_source=generator&theme=0`}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="rounded-2xl"
                />
              </div>
              <div className="mt-6 flex justify-center">
                <a
                  href={`https://open.spotify.com/playlist/${SPOTIFY_PLAYLIST_ID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  Abrir playlist no Spotify
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          {viewMode === "tracks" && (
            <div className="space-y-6">
              {SPOTIFY_TRACKS.map((trackUri, index) => {
                const trackId = trackUri.split(":")[2]
                return (
                  <div
                    key={trackUri}
                    className="bg-card rounded-3xl shadow-xl overflow-hidden border border-border p-6"
                  >
                    <div className="relative w-full" style={{ height: "152px" }}>
                      <iframe
                        src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
                        width="100%"
                        height="152"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                )
              })}
              <div className="text-center text-sm text-muted-foreground mt-4">
                <p>
                  💡 Dica: Clique no botão play para ouvir as músicas diretamente aqui, ou abra no Spotify para a
                  experiência completa!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
