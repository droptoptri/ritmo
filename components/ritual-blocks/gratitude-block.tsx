"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Heart, Check, SkipForward } from "lucide-react"
import { translations, type Language } from "@/lib/translations"

interface GratitudeBlockProps {
  language: Language
  onComplete: (gratitudes: string[]) => void
  onSkip?: () => void
}

export function GratitudeBlock({ language, onComplete, onSkip }: GratitudeBlockProps) {
  const [gratitudes, setGratitudes] = useState(["", "", ""])
  const [completed, setCompleted] = useState(false)
  const t = translations[language].gratitude

  const handleGratitudeChange = (index: number, value: string) => {
    const newGratitudes = [...gratitudes]
    newGratitudes[index] = value
    setGratitudes(newGratitudes)
  }

  const handleComplete = () => {
    const filledGratitudes = gratitudes.filter((g) => g.trim() !== "")
    if (filledGratitudes.length > 0) {
      setCompleted(true)
      setTimeout(() => {
        onComplete(filledGratitudes)
      }, 800)
    }
  }

  const canComplete = gratitudes.some((g) => g.trim() !== "")

  return (
    <Card className="p-8">
      <div className="flex flex-col items-center text-center space-y-6">
        <div
          className={`w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center transition-all ${completed ? "scale-110 bg-primary" : ""}`}
        >
          {completed ? (
            <Check className="w-10 h-10 text-primary-foreground" />
          ) : (
            <Heart className="w-10 h-10 text-primary" />
          )}
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-serif">{t.title}</h2>
          <p className="text-muted-foreground text-lg">{t.prompt}</p>
        </div>

        <div className="w-full max-w-md space-y-4">
          {gratitudes.map((gratitude, index) => (
            <div key={index} className="space-y-2">
              <label className="text-sm text-muted-foreground text-left block">{index + 1}.</label>
              <Textarea
                value={gratitude}
                onChange={(e) => handleGratitudeChange(index, e.target.value)}
                placeholder={language === "en" ? "I'm grateful for..." : "Я благодарен за..."}
                disabled={completed}
                className="resize-none rounded-2xl"
                rows={2}
              />
            </div>
          ))}
        </div>

        <div className="pt-4 w-full max-w-sm space-y-3">
          <Button
            onClick={handleComplete}
            disabled={!canComplete || completed}
            className="w-full h-14 text-lg rounded-full"
            size="lg"
          >
            {completed ? <Check className="w-5 h-5 mr-2" /> : null}
            {completed ? translations[language].complete : translations[language].next}
          </Button>
          {onSkip && !completed && (
            <Button variant="ghost" onClick={onSkip} className="w-full gap-2">
              <SkipForward className="w-4 h-4" />
              {translations[language].skip}
            </Button>
          )}
        </div>

        {completed && (
          <p className="text-sm text-primary/70 italic animate-in fade-in duration-500">
            {translations[language].encouragement.soProud}
          </p>
        )}
      </div>
    </Card>
  )
}
