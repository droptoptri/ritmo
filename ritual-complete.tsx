"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle2, Calendar } from "lucide-react"
import type { Language } from "@/lib/translations"

interface RitualCompleteProps {
  language: Language
  onRestart: () => void
  streak?: number
}

export function RitualComplete({ language, onRestart, streak = 1 }: RitualCompleteProps) {
  const content = {
    en: {
      title: "Ritual Complete!",
      subtitle: "You've completed your morning ritual",
      streak: "Day Streak",
      message: "You're building a powerful habit. See you tomorrow!",
      done: "Done",
      customize: "Customize Ritual",
    },
    ru: {
      title: "Ритуал завершён!",
      subtitle: "Ты завершил утренний ритуал",
      streak: "Дней подряд",
      message: "Ты создаёшь мощную привычку. До завтра!",
      done: "Готово",
      customize: "Настроить ритуал",
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center space-y-6">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12 text-primary" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-serif text-balance">{t.title}</h2>
            <p className="text-muted-foreground">{t.subtitle}</p>
          </div>

          <div className="py-6">
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-lg bg-muted">
              <Calendar className="w-6 h-6 text-primary" />
              <div className="text-left">
                <div className="text-3xl font-serif text-primary">{streak}</div>
                <div className="text-sm text-muted-foreground">{t.streak}</div>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground text-pretty">{t.message}</p>

          <div className="space-y-3 pt-4">
            <Button onClick={onRestart} className="w-full h-14 text-lg" size="lg">
              {t.done}
            </Button>
            <Button onClick={onRestart} variant="outline" className="w-full bg-transparent" size="lg">
              {t.customize}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
