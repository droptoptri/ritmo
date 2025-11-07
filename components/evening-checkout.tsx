"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Moon, Star, Check } from "lucide-react"
import type { Language } from "@/lib/translations"

interface EveningCheckoutProps {
  language: Language
  onComplete: (reflection: string, wins: string[]) => void
  isPremium: boolean
}

export function EveningCheckout({ language, onComplete, isPremium }: EveningCheckoutProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [reflection, setReflection] = useState("")
  const [wins, setWins] = useState(["", "", ""])
  const [completed, setCompleted] = useState(false)

  const content = {
    en: {
      title: "Evening Check-out",
      subtitle: "Reflect on your day",
      reflectionTitle: "Daily Reflection",
      reflectionPrompt: "How was your day? What did you learn?",
      reflectionPlaceholder: "Today I...",
      winsTitle: "Today's Wins",
      winsPrompt: "What are 3 things you accomplished today?",
      winPlaceholder: "I accomplished...",
      complete: "Complete",
      next: "Next",
      premiumOnly: "Premium Feature",
      premiumMessage: "Evening check-out is available for premium members",
    },
    ru: {
      title: "Вечерний ритуал",
      subtitle: "Подведи итоги дня",
      reflectionTitle: "Рефлексия дня",
      reflectionPrompt: "Как прошёл твой день? Что ты узнал?",
      reflectionPlaceholder: "Сегодня я...",
      winsTitle: "Победы дня",
      winsPrompt: "Какие 3 вещи ты сделал сегодня?",
      winPlaceholder: "Я сделал...",
      complete: "Завершить",
      next: "Далее",
      premiumOnly: "Премиум функция",
      premiumMessage: "Вечерний ритуал доступен для премиум пользователей",
    },
  }

  const t = content[language]

  const handleWinChange = (index: number, value: string) => {
    const newWins = [...wins]
    newWins[index] = value
    setWins(newWins)
  }

  const handleNext = () => {
    if (currentStep === 0 && reflection.trim()) {
      setCurrentStep(1)
    }
  }

  const handleComplete = () => {
    const filledWins = wins.filter((w) => w.trim() !== "")
    if (filledWins.length > 0) {
      setCompleted(true)
      setTimeout(() => {
        onComplete(reflection, filledWins)
      }, 800)
    }
  }

  if (!isPremium) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md p-8">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto">
              <Moon className="w-10 h-10 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-serif">{t.premiumOnly}</h2>
              <p className="text-muted-foreground">{t.premiumMessage}</p>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto space-y-6 py-8">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Moon className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-serif">{t.title}</h1>
          <p className="text-muted-foreground">{t.subtitle}</p>
        </div>

        <div className="flex gap-2 justify-center">
          {[0, 1].map((index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentStep ? "w-12 bg-primary" : index < currentStep ? "w-8 bg-primary/50" : "w-8 bg-muted"
              }`}
            />
          ))}
        </div>

        {currentStep === 0 && (
          <Card className="p-8">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-serif">{t.reflectionTitle}</h2>
                <p className="text-muted-foreground">{t.reflectionPrompt}</p>
              </div>

              <Textarea
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder={t.reflectionPlaceholder}
                className="resize-none min-h-40"
                rows={6}
              />

              <Button onClick={handleNext} disabled={!reflection.trim()} className="w-full h-12" size="lg">
                {t.next}
              </Button>
            </div>
          </Card>
        )}

        {currentStep === 1 && (
          <Card className="p-8">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Star className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-serif">{t.winsTitle}</h2>
                </div>
                <p className="text-muted-foreground">{t.winsPrompt}</p>
              </div>

              <div className="space-y-4">
                {wins.map((win, index) => (
                  <div key={index} className="space-y-2">
                    <label className="text-sm text-muted-foreground text-left block">{index + 1}.</label>
                    <Textarea
                      value={win}
                      onChange={(e) => handleWinChange(index, e.target.value)}
                      placeholder={t.winPlaceholder}
                      disabled={completed}
                      className="resize-none"
                      rows={2}
                    />
                  </div>
                ))}
              </div>

              <Button
                onClick={handleComplete}
                disabled={!wins.some((w) => w.trim() !== "") || completed}
                className="w-full h-12"
                size="lg"
              >
                {completed ? <Check className="w-5 h-5 mr-2" /> : null}
                {completed ? t.complete : t.complete}
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
