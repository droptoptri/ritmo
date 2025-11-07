"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Droplets, Check, SkipForward, Play, Square } from "lucide-react"
import { translations, type Language } from "@/lib/translations"

interface ShowerBlockProps {
  language: Language
  onComplete: () => void
  onSkip?: () => void
}

export function ShowerBlock({ language, onComplete, onSkip }: ShowerBlockProps) {
  const [completed, setCompleted] = useState(false)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const t = translations[language].shower

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerRunning) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleStartTimer = () => {
    setIsTimerRunning(true)
    setElapsedTime(0)
  }

  const handleEndSession = () => {
    setIsTimerRunning(false)
    setCompleted(true)
    setTimeout(() => {
      onComplete()
    }, 1500)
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
            <Droplets className="w-10 h-10 text-primary" />
          )}
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-serif text-balance">{t.title}</h2>
          <p className="text-muted-foreground text-lg">{t.description}</p>
          <p className="text-sm text-primary/60 italic pt-2 max-w-md">{t.subtitle}</p>
        </div>

        <div className="bg-muted/50 p-6 rounded-2xl max-w-md">
          <p className="text-sm leading-relaxed text-foreground/80">{t.instructions}</p>
        </div>

        {!isTimerRunning && !completed && (
          <div className="pt-4 w-full max-w-sm space-y-3">
            <Button
              onClick={handleStartTimer}
              className="w-full h-14 text-lg rounded-full shadow-md hover:shadow-lg transition-all"
              size="lg"
            >
              <Play className="w-5 h-5 mr-2" />
              {t.startTimer}
            </Button>
            {onSkip && (
              <Button variant="ghost" onClick={onSkip} className="w-full gap-2 rounded-full">
                <SkipForward className="w-4 h-4" />
                {translations[language].skip}
              </Button>
            )}
          </div>
        )}

        {isTimerRunning && !completed && (
          <div className="space-y-4 w-full max-w-sm">
            <div className="text-5xl font-serif text-primary">{formatTime(elapsedTime)}</div>
            <Button
              onClick={handleEndSession}
              variant="outline"
              className="w-full h-14 text-lg rounded-full shadow-md bg-transparent"
              size="lg"
            >
              <Square className="w-5 h-5 mr-2" />
              {t.endSession}
            </Button>
          </div>
        )}

        {completed && (
          <div className="space-y-3 animate-in fade-in duration-500">
            <div className="flex items-center gap-2 text-primary">
              <Check className="w-6 h-6" />
              <p className="text-lg font-medium">{t.sessionComplete}</p>
            </div>
            <p className="text-sm text-muted-foreground">
              {t.duration}: {formatTime(elapsedTime)}
            </p>
            <p className="text-sm text-primary/70 italic">{translations[language].encouragement.almostThere}</p>
          </div>
        )}
      </div>
    </Card>
  )
}
