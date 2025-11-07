"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Sparkles, Check, SkipForward } from "lucide-react"
import { translations, type Language } from "@/lib/translations"

interface AffirmationBlockProps {
  language: Language
  onComplete: (affirmations: string[]) => void
  onSkip?: () => void
}

export function AffirmationBlock({ language, onComplete, onSkip }: AffirmationBlockProps) {
  const [selectedAffirmations, setSelectedAffirmations] = useState<string[]>([])
  const [customAffirmation, setCustomAffirmation] = useState("")
  const [completed, setCompleted] = useState(false)
  const t = translations[language].affirmation

  const toggleAffirmation = (affirmation: string) => {
    if (selectedAffirmations.includes(affirmation)) {
      setSelectedAffirmations(selectedAffirmations.filter((a) => a !== affirmation))
    } else {
      setSelectedAffirmations([...selectedAffirmations, affirmation])
    }
  }

  const handleComplete = () => {
    const allAffirmations = [...selectedAffirmations]
    if (customAffirmation.trim()) {
      allAffirmations.push(customAffirmation.trim())
    }

    if (allAffirmations.length > 0) {
      setCompleted(true)
      setTimeout(() => {
        onComplete(allAffirmations)
      }, 800)
    }
  }

  return (
    <Card className="p-8 shadow-lg">
      <div className="flex flex-col items-center text-center space-y-6">
        <div
          className={`w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-500 ${completed ? "scale-110 bg-primary shadow-lg" : ""}`}
        >
          {completed ? (
            <Check className="w-10 h-10 text-primary-foreground" />
          ) : (
            <Sparkles className="w-10 h-10 text-primary animate-soft-glow" />
          )}
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-serif text-balance">{t.title}</h2>
          <p className="text-muted-foreground text-lg">{t.prompt}</p>
          <p className="text-sm text-primary/60 italic pt-2 max-w-md">{t.instruction}</p>
        </div>

        <div className="w-full max-w-md space-y-3">
          {t.presets.map((affirmation, index) => (
            <button
              key={index}
              onClick={() => toggleAffirmation(affirmation)}
              disabled={completed}
              className={`w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left flex items-start gap-3 ${
                selectedAffirmations.includes(affirmation)
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              } ${completed ? "opacity-50" : ""}`}
            >
              <Checkbox checked={selectedAffirmations.includes(affirmation)} className="mt-0.5" />
              <p className="text-sm leading-relaxed flex-1">{affirmation}</p>
            </button>
          ))}
        </div>

        <div className="w-full max-w-md">
          <Input
            value={customAffirmation}
            onChange={(e) => setCustomAffirmation(e.target.value)}
            placeholder={t.customPlaceholder}
            disabled={completed}
            className="rounded-2xl h-12 text-center"
          />
        </div>

        <div className="pt-4 w-full max-w-sm space-y-3">
          <Button
            onClick={handleComplete}
            disabled={(selectedAffirmations.length === 0 && !customAffirmation.trim()) || completed}
            className="w-full h-14 text-lg rounded-full shadow-md hover:shadow-lg transition-all"
            size="lg"
          >
            {completed ? <Check className="w-5 h-5 mr-2" /> : null}
            {completed ? translations[language].complete : translations[language].next}
          </Button>
          {onSkip && !completed && (
            <Button variant="ghost" onClick={onSkip} className="w-full gap-2 rounded-full">
              <SkipForward className="w-4 h-4" />
              {translations[language].skip}
            </Button>
          )}
        </div>

        {completed && (
          <p className="text-sm text-primary/70 italic animate-in fade-in duration-500">
            {translations[language].encouragement.wonderfulProgress}
          </p>
        )}
      </div>
    </Card>
  )
}
