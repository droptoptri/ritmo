"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX } from "lucide-react"
import { translations, type Language } from "@/lib/translations"

interface MusicPlayerProps {
  language: Language
}

export function MusicPlayer({ language }: MusicPlayerProps) {
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const t = translations[language].profile

  useEffect(() => {
    // Check if music was previously muted
    const savedMuteState = localStorage.getItem("ritmo-music-muted")
    if (savedMuteState === "true") {
      setIsMuted(true)
    } else {
      // Auto-play calm background music
      playMusic()
    }
  }, [])

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        // Auto-play might be blocked by browser
        setIsPlaying(false)
      })
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    const newMuteState = !isMuted
    setIsMuted(newMuteState)
    localStorage.setItem("ritmo-music-muted", String(newMuteState))

    if (audioRef.current) {
      if (newMuteState) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        playMusic()
      }
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} loop>
        {/* Placeholder for calm background music - you can replace with actual audio file */}
        <source src="/calm-music.mp3" type="audio/mpeg" />
      </audio>

      <Button
        onClick={toggleMute}
        size="lg"
        className="rounded-full w-14 h-14 shadow-[0_4px_20px_rgba(139,115,85,0.2)] hover:shadow-[0_6px_25px_rgba(139,115,85,0.3)] transition-all bg-gradient-to-br from-[#A89580] to-[#8B7355] hover:from-[#9A8670] hover:to-[#7D6549] text-white"
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </Button>

      {isPlaying && !isMuted && (
        <div className="absolute -top-12 right-0 bg-[#8B7355] text-white px-3 py-1 rounded-full text-xs whitespace-nowrap animate-in fade-in slide-in-from-bottom-2">
          {t.musicOn}
        </div>
      )}
    </div>
  )
}
