"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"
import Image from "next/image"

interface WelcomeScreenProps {
  language: Language
  onContinue: () => void
}

export function WelcomeScreen({ language, onContinue }: WelcomeScreenProps) {
  const t = translations[language]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F5E6D3] via-[#F0DFC8] to-[#E8D5BA] p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-gradient-to-br from-[#E8DFD0] via-[#D4C4B0] to-[#C9B8A3] rounded-full blur-3xl animate-sunrise-glow" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-gradient-to-br from-[#F5F1E8] to-[#E8DFD0] rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <Card className="w-full max-w-md p-12 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[32px] border-[#D4C4B0]/30 bg-white/95 backdrop-blur-sm relative z-10">
        <div className="text-center space-y-10">
          <div className="space-y-6">
            <div className="flex justify-center">
              <Image src="/ritmo-logo.png" alt="Ritmo" width={120} height={120} className="drop-shadow-sm" />
            </div>
            <p className="text-lg text-[#A89580] text-pretty leading-relaxed px-2">{t.startScreen.description}</p>
          </div>

          <Button
            onClick={onContinue}
            className="w-full h-16 text-xl rounded-full shadow-[0_4px_20px_rgba(139,115,85,0.15)] hover:shadow-[0_6px_25px_rgba(139,115,85,0.25)] transition-all duration-300 bg-gradient-to-r from-[#A89580] to-[#8B7355] hover:from-[#9A8670] hover:to-[#7D6549] text-white font-medium"
            size="lg"
          >
            {language === "en" ? "Start" : "Начать"}
          </Button>
        </div>
      </Card>
    </div>
  )
}
