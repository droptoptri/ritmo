"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles } from "lucide-react"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface UpgradePromptProps {
  language: Language
  onUpgrade: () => void
  onDismiss: () => void
}

export function UpgradePrompt({ language, onUpgrade, onDismiss }: UpgradePromptProps) {
  const t = translations[language]

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
      <Card className="w-full max-w-md p-8 rounded-3xl shadow-2xl border-amber-200 bg-gradient-to-br from-amber-50 to-rose-50 animate-in zoom-in-95 duration-300">
        <div className="text-center space-y-6">
          <Sparkles className="w-16 h-16 mx-auto text-amber-600 animate-pulse-slow" />
          <div className="space-y-2">
            <h2 className="text-2xl font-serif text-balance">{t.upgradePrompt.title}</h2>
            <p className="text-muted-foreground text-pretty">{t.upgradePrompt.description}</p>
          </div>
          <div className="space-y-3 pt-2">
            <Button
              onClick={onUpgrade}
              className="w-full h-14 text-lg rounded-full shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600"
            >
              {t.upgradePrompt.upgradeButton}
            </Button>
            <Button onClick={onDismiss} variant="ghost" className="w-full h-12 rounded-full">
              {t.upgradePrompt.maybeLater}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
