"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Check, SkipForward } from "lucide-react"
import { translations, type Language } from "@/lib/translations"

interface AffirmationGratitudeBlockProps {
  language: Language
  onComplete: (data: { affirmations: string[]; gratitudes: string[] }) => void
  onSkip?: () => void
}

export function AffirmationGratitudeBlock({ language, onComplete, onSkip }: AffirmationGratitudeBlockProps) {
  const [customText, setCustomText] = useState("")
  const [completed, setCompleted] = useState(false)
  const isCompletingRef = useRef(false)
  const t = translations[language].affirmationGratitude

  const [selectedAffirmations, setSelectedAffirmations] = useState<string[]>([])

  useEffect(() => {
    // Select 3 random affirmations from the presets
    const shuffled = [...t.presets].sort(() => Math.random() - 0.5)
    setSelectedAffirmations(shuffled.slice(0, 3))
  }, [language])

  const handleComplete = () => {
    if (isCompletingRef.current) {
      return
    }

    isCompletingRef.current = true
    setCompleted(true)

    const data = {
      affirmations: selectedAffirmations,
      gratitudes: customText.trim() ? [customText.trim()] : [],
    }

    setTimeout(() => {
      onComplete(data)
    }, 800)
  }

  return (
    <Card className="p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[32px] relative overflow-hidden border-[#D4C4B0]/30 bg-white/90 backdrop-blur-sm">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F1E8]/30 via-transparent to-[#E8DFD0]/20 animate-pulse-slow pointer-events-none" />

      <div className="relative flex flex-col items-center text-center space-y-6">
        <div
          className={`w-20 h-20 rounded-full bg-gradient-to-br from-[#E8DFD0] to-[#D4C4B0] flex items-center justify-center transition-all duration-500 shadow-[0_4px_20px_rgba(139,115,85,0.15)] ${completed ? "scale-110 shadow-[0_6px_25px_rgba(139,115,85,0.25)]" : ""}`}
        >
          {completed ? (
            <Check className="w-10 h-10 text-[#8B7355]" />
          ) : (
            <Sparkles className="w-10 h-10 text-[#A89580] animate-soft-glow" />
          )}
        </div>

        <div className="space-y-3">
          <h2 className="text-3xl font-serif text-balance text-[#8B7355]">{t.title}</h2>
          <p className="text-sm text-[#A89580] italic max-w-md leading-relaxed px-4">{t.instruction}</p>
        </div>

        <div className="w-full max-w-md space-y-3 pt-2">
          {selectedAffirmations.map((affirmation, index) => (
            <div
              key={index}
              className="p-5 rounded-[24px] bg-gradient-to-br from-[#F5F1E8] to-[#EDE7DC] border border-[#D4C4B0]/30 shadow-[0_2px_10px_rgba(139,115,85,0.08)] hover:shadow-[0_4px_15px_rgba(139,115,85,0.12)] transition-all duration-300"
            >
              <p className="text-sm leading-relaxed text-[#6B5D52]">{affirmation}</p>
            </div>
          ))}
        </div>

        <div className="w-full max-w-md pt-2">
          <Textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder={t.customPlaceholder}
            disabled={completed}
            className="resize-none rounded-[24px] border-[#D4C4B0]/40 bg-white/50 backdrop-blur-sm min-h-[80px] text-[#6B5D52] placeholder:text-[#A89580]/50"
            rows={3}
          />
        </div>

        <div className="pt-4 w-full max-w-sm space-y-3">
          <Button
            onClick={handleComplete}
            disabled={completed}
            className="w-full h-14 text-lg rounded-full shadow-[0_4px_20px_rgba(139,115,85,0.15)] hover:shadow-[0_6px_25px_rgba(139,115,85,0.25)] transition-all bg-gradient-to-r from-[#A89580] to-[#8B7355] hover:from-[#9A8670] hover:to-[#7D6549] text-white font-medium"
            size="lg"
          >
            {completed ? <Check className="w-5 h-5 mr-2" /> : null}
            {completed ? translations[language].complete : translations[language].next}
          </Button>
          {onSkip && !completed && (
            <Button
              variant="ghost"
              onClick={onSkip}
              className="w-full gap-2 rounded-full text-[#A89580] hover:text-[#8B7355] hover:bg-[#D4C4B0]/10"
            >
              <SkipForward className="w-4 h-4" />
              {translations[language].skip}
            </Button>
          )}
        </div>

        {completed && (
          <p className="text-sm text-[#A89580] italic animate-in fade-in duration-500">
            {translations[language].encouragement.beautifulWork}
          </p>
        )}
      </div>
    </Card>
  )
}
