"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Droplet, Check } from "lucide-react"
import { translations, type Language } from "@/lib/translations"

interface WaterBlockProps {
  language: Language
  onComplete: () => void
  onSkip?: () => void
}

export function WaterBlock({ language, onComplete, onSkip }: WaterBlockProps) {
  const [completed, setCompleted] = useState(false)
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null)
  const t = translations[language].water

  const handleAnswer = (response: "yes" | "no") => {
    setAnswer(response)
    setCompleted(true)
    setTimeout(() => {
      onComplete()
    }, 1200)
  }

  return (
    <Card className="p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[32px] relative overflow-hidden border-[#D4C4B0]/30 bg-white/90 backdrop-blur-sm">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F1E8]/30 via-transparent to-[#E8DFD0]/20 animate-pulse-slow pointer-events-none" />

      <div className="relative flex flex-col items-center text-center space-y-6">
        <div
          className={`w-20 h-20 rounded-full bg-gradient-to-br from-[#E8DFD0] to-[#D4C4B0] flex items-center justify-center transition-all duration-700 shadow-[0_4px_20px_rgba(139,115,85,0.15)] ${
            completed ? "scale-110 shadow-[0_6px_25px_rgba(139,115,85,0.25)] animate-bounce-gentle" : ""
          }`}
        >
          {completed ? (
            <Check className="w-10 h-10 text-[#8B7355] animate-in zoom-in duration-500" />
          ) : (
            <Droplet className="w-10 h-10 text-[#A89580]" />
          )}
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-serif text-balance text-[#8B7355]">{t.prompt}</h2>
          <p className="text-sm text-[#A89580]/70 italic pt-1">{t.subtitle}</p>
        </div>

        {!completed && (
          <div className="pt-4 w-full max-w-sm flex gap-4">
            <Button
              onClick={() => handleAnswer("yes")}
              className="flex-1 h-14 text-lg rounded-full shadow-[0_4px_20px_rgba(139,115,85,0.15)] hover:shadow-[0_6px_25px_rgba(139,115,85,0.25)] transition-all bg-gradient-to-r from-[#A89580] to-[#8B7355] hover:from-[#9A8670] hover:to-[#7D6549] text-white font-medium"
              size="lg"
            >
              {translations[language].water.yes || "Да"}
            </Button>
            <Button
              onClick={() => handleAnswer("no")}
              variant="outline"
              className="flex-1 h-14 text-lg rounded-full border-[#D4C4B0] text-[#8B7355] hover:bg-[#F5F1E8] transition-all"
              size="lg"
            >
              {translations[language].water.no || "Нет"}
            </Button>
          </div>
        )}

        {completed && (
          <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center gap-2 text-[#A89580]">
              <Check className="w-6 h-6" />
              <p className="text-lg font-medium">
                {answer === "yes"
                  ? translations[language].encouragement.wonderfulProgress
                  : translations[language].encouragement.gentlyNow}
              </p>
            </div>
            <p className="text-sm text-[#A89580] italic">{translations[language].encouragement.takeYourTime}</p>
          </div>
        )}
      </div>
    </Card>
  )
}
