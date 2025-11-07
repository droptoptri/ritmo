"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, TrendingUp, Award, Flame } from "lucide-react"
import type { Language } from "@/lib/translations"
import { loadSessions, calculateStreak } from "@/lib/ritual-storage"

interface StreakDashboardProps {
  language: Language
  onClose: () => void
}

export function StreakDashboard({ language, onClose }: StreakDashboardProps) {
  const sessions = loadSessions()
  const streak = calculateStreak()
  const totalSessions = sessions.length

  const content = {
    en: {
      title: "Your Progress",
      currentStreak: "Current Streak",
      days: "days",
      totalRituals: "Total Rituals",
      completed: "completed",
      thisWeek: "This Week",
      achievement: "Keep going!",
      close: "Close",
    },
    ru: {
      title: "Твой прогресс",
      currentStreak: "Текущая серия",
      days: "дней",
      totalRituals: "Всего ритуалов",
      completed: "завершено",
      thisWeek: "На этой неделе",
      achievement: "Продолжай!",
      close: "Закрыть",
    },
  }

  const t = content[language]

  // Calculate this week's sessions
  const today = new Date()
  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - today.getDay())
  weekStart.setHours(0, 0, 0, 0)

  const thisWeekSessions = sessions.filter((session) => {
    const sessionDate = new Date(session.date)
    return sessionDate >= weekStart
  })

  // Get last 7 days for calendar view
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    return date.toISOString().split("T")[0]
  })

  const hasSessionOnDate = (dateStr: string) => {
    return sessions.some((s) => s.date === dateStr)
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto space-y-6 py-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-serif">{t.title}</h1>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Flame className="w-10 h-10 text-primary" />
            </div>
            <div className="text-left">
              <div className="text-4xl font-serif text-primary">{streak}</div>
              <div className="text-sm text-muted-foreground">{t.days}</div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium">{t.currentStreak}</div>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-serif">{totalSessions}</div>
            <div className="text-sm text-muted-foreground">{t.totalRituals}</div>
          </Card>

          <Card className="p-6 text-center">
            <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-serif">{thisWeekSessions.length}</div>
            <div className="text-sm text-muted-foreground">{t.thisWeek}</div>
          </Card>
        </div>

        <Card className="p-6">
          <div className="space-y-4">
            <div className="text-sm font-medium text-center mb-4">
              {language === "en" ? "Last 7 Days" : "Последние 7 дней"}
            </div>
            <div className="flex justify-between gap-2">
              {last7Days.map((dateStr) => {
                const date = new Date(dateStr)
                const dayName = date.toLocaleDateString(language === "en" ? "en-US" : "ru-RU", { weekday: "short" })
                const hasSession = hasSessionOnDate(dateStr)

                return (
                  <div key={dateStr} className="flex-1 text-center">
                    <div className="text-xs text-muted-foreground mb-2">{dayName}</div>
                    <div
                      className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center ${
                        hasSession ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      {hasSession ? (
                        <Award className="w-5 h-5" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Card>

        {streak >= 7 && (
          <Card className="p-6 bg-primary/5 border-primary/20">
            <div className="text-center space-y-2">
              <Award className="w-12 h-12 text-primary mx-auto" />
              <div className="text-lg font-medium">{t.achievement}</div>
              <p className="text-sm text-muted-foreground">
                {language === "en"
                  ? "You're building an incredible habit. Keep it up!"
                  : "Ты создаёшь невероятную привычку. Продолжай!"}
              </p>
            </div>
          </Card>
        )}

        <Button onClick={onClose} className="w-full h-12" size="lg">
          {t.close}
        </Button>
      </div>
    </div>
  )
}
