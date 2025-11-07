"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Settings, Calendar, Award, LogIn, Volume2, VolumeX } from "lucide-react"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"
import { getTelegramUser } from "@/lib/telegram"
import { PremiumBadge } from "@/components/premium-badge"

interface ProfileScreenProps {
  language: Language
  streak: number
  isPremium: boolean
  onBack: () => void
  onUpgrade: () => void
  onSettings: () => void
  onChangeLanguage: () => void
  isMusicMuted: boolean
  onToggleMusic: () => void
}

export function ProfileScreen({
  language,
  streak,
  isPremium,
  onBack,
  onUpgrade,
  onSettings,
  onChangeLanguage,
  isMusicMuted,
  onToggleMusic,
}: ProfileScreenProps) {
  const t = translations[language]
  const telegramUser = getTelegramUser()
  const userName = telegramUser?.first_name || telegramUser?.username || t.profile.guest
  const isLoggedIn = !!telegramUser

  return (
    <div className="min-h-screen bg-[#F5E6D3] p-4">
      <header className="container mx-auto max-w-2xl mb-6">
        <Button variant="ghost" onClick={onBack} className="gap-2 rounded-full text-[#8B7355] hover:bg-[#E8DFD0]">
          <ArrowLeft className="w-4 h-4" />
          {t.profile.back}
        </Button>
      </header>

      <main className="container mx-auto max-w-2xl space-y-6">
        <Card className="p-8 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-[#D4C4B0]/30 bg-white/90 backdrop-blur-sm">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-serif mb-2 text-[#8B7355]">{userName}</h1>
              {isPremium && <PremiumBadge language={language} />}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onSettings}
              className="rounded-full text-[#8B7355] hover:bg-[#E8DFD0]"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-[#F5F1E8] to-[#EDE7DC] p-6 rounded-[24px] border border-[#D4C4B0]/30">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-[#A89580]" />
                <span className="text-sm text-[#6B5D52]">{t.profile.streak}</span>
              </div>
              <p className="text-3xl font-bold text-[#8B7355]">{streak}</p>
            </div>

            <div className="bg-gradient-to-br from-[#F5F1E8] to-[#EDE7DC] p-6 rounded-[24px] border border-[#D4C4B0]/30">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-[#A89580]" />
                <span className="text-sm text-[#6B5D52]">{t.profile.plan}</span>
              </div>
              <p className="text-lg font-semibold text-[#8B7355]">
                {isPremium ? t.profile.premiumPlan : t.profile.freePlan}
              </p>
            </div>
          </div>

          {!isLoggedIn && (
            <Button
              variant="outline"
              className="w-full h-12 rounded-full border-[#D4C4B0] text-[#8B7355] hover:bg-[#F5F1E8] mb-4 bg-transparent"
            >
              <LogIn className="w-4 h-4 mr-2" />
              {t.profile.login}
            </Button>
          )}
        </Card>

        <Card className="p-6 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-[#D4C4B0]/30 bg-white/90 backdrop-blur-sm">
          <h3 className="text-lg font-semibold mb-4 text-[#8B7355]">{t.profile.settings}</h3>
          <div className="space-y-2">
            <Button
              variant="ghost"
              onClick={onChangeLanguage}
              className="w-full justify-start rounded-full h-12 text-[#6B5D52] hover:bg-[#F5F1E8]"
            >
              {t.profile.changeLanguage}
            </Button>
            <Button
              variant="ghost"
              onClick={onSettings}
              className="w-full justify-start rounded-full h-12 text-[#6B5D52] hover:bg-[#F5F1E8]"
            >
              {t.profile.customizeRituals}
            </Button>
            <Button
              variant="ghost"
              onClick={onToggleMusic}
              className="w-full justify-start rounded-full h-12 text-[#6B5D52] hover:bg-[#F5F1E8]"
            >
              {isMusicMuted ? <VolumeX className="w-4 h-4 mr-2" /> : <Volume2 className="w-4 h-4 mr-2" />}
              {t.profile.backgroundMusic}: {isMusicMuted ? t.profile.musicOff : t.profile.musicOn}
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
