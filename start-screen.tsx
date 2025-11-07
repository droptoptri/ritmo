"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { User } from "lucide-react"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"
import Image from "next/image"

interface StartScreenProps {
  language: Language
  onStart: () => void
  onProfile: () => void
}

export function StartScreen({ language, onStart, onProfile }: StartScreenProps) {
  const t = translations[language]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F5E6D3] via-[#F0DFC8] to-[#E8D5BA] p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#D4C4B0] to-[#C9B8A3] rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-[#E8DFD0] to-[#D4C4B0] rounded-full blur-3xl animate-sunrise-glow" />
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={onProfile}
        className="absolute top-4 right-4 rounded-full w-12 h-12 shadow-md bg-white/80 backdrop-blur-sm hover:bg-white z-10"
      >
        <User className="w-5 h-5 text-[#8B7355]" />
      </Button>

      <Card className="w-full max-w-md p-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[32px] border-[#D4C4B0]/30 bg-white/95 backdrop-blur-sm relative z-10">
        <div className="text-center space-y-8">
          <div className="space-y-6">
            <div className="flex justify-center">
              <Image src="/ritmo-logo.png" alt="Ritmo" width={120} height={120} className="drop-shadow-sm" />
            </div>
            <p className="text-lg text-[#A89580] text-pretty leading-relaxed">{t.startScreen.description}</p>
          </div>

          <Button
            onClick={onStart}
            className="w-full h-16 text-xl rounded-full shadow-[0_4px_20px_rgba(139,115,85,0.15)] hover:shadow-[0_6px_25px_rgba(139,115,85,0.25)] transition-all duration-300 bg-gradient-to-r from-[#A89580] to-[#8B7355] hover:from-[#9A8670] hover:to-[#7D6549] text-white font-medium"
            size="lg"
          >
            {t.startScreen.startButton}
          </Button>
        </div>
      </Card>
    </div>
  )
}
