"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PersonalizationSetup, type RitualType } from "@/components/personalization-setup"
import { RitualComplete } from "@/components/ritual-complete"
import { SubscriptionModal } from "@/components/subscription-modal"
import { PremiumBadge } from "@/components/premium-badge"
import { StreakDashboard } from "@/components/streak-dashboard"
import { EveningCheckout } from "@/components/evening-checkout"
import { StartScreen } from "@/components/start-screen"
import { ProfileScreen } from "@/components/profile-screen"
import { WelcomeScreen } from "@/components/welcome-screen"
import { UpgradePrompt } from "@/components/upgrade-prompt"
import { WaterBlock } from "@/components/ritual-blocks/water-block"
import { BreathingBlock } from "@/components/ritual-blocks/breathing-block"
import { AffirmationGratitudeBlock } from "@/components/ritual-blocks/affirmation-gratitude-block"
import { MovementBlock } from "@/components/ritual-blocks/movement-block"
import { ShowerBlock } from "@/components/ritual-blocks/shower-block"
import type { Language } from "@/lib/translations"
import {
  savePreferences,
  loadPreferences,
  saveSession,
  calculateStreak,
  hasCompletedMorningRitual,
  hasCompletedEveningCheckout,
  isFirstTimeUser,
  markUserAsReturning,
} from "@/lib/ritual-storage"
import { isPremium } from "@/lib/subscription"
import { getTelegramWebApp } from "@/lib/telegram"
import { Sparkles, BarChart3, Moon } from "lucide-react"
import Image from "next/image"

type AppState =
  | "language-selection"
  | "welcome"
  | "practice-selection"
  | "start-screen"
  | "ritual-flow"
  | "profile"
  | "streak-dashboard"
  | "evening-checkout"

export default function HomePage() {
  const [appState, setAppState] = useState<AppState>("language-selection")
  const [language, setLanguage] = useState<Language | null>(null)
  const [selectedRituals, setSelectedRituals] = useState<RitualType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false)
  const [premium, setPremium] = useState(false)

  useEffect(() => {
    const webApp = getTelegramWebApp()
    if (webApp) {
      webApp.ready()
      webApp.expand()
    }

    const prefs = loadPreferences()
    if (prefs) {
      setSelectedRituals(prefs.selectedRituals)
    }

    setPremium(isPremium())
    setIsLoading(false)
  }, [])

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang)
    const firstTime = isFirstTimeUser()

    const prefs = loadPreferences()
    if (prefs) {
      savePreferences({
        ...prefs,
        language: lang,
      })
    } else {
      savePreferences({
        language: lang,
        selectedRituals: [],
        streak: 0,
      })
    }

    setAppState(firstTime ? "welcome" : "start-screen")
  }

  const handleWelcomeContinue = () => {
    setAppState("practice-selection")
  }

  const handlePersonalizationComplete = (rituals: RitualType[]) => {
    setSelectedRituals(rituals)
    if (language) {
      savePreferences({
        language,
        selectedRituals: rituals,
        streak: calculateStreak(),
      })
      markUserAsReturning()
    }
    setAppState("start-screen")
  }

  const handleStartRitual = () => {
    setAppState("ritual-flow")
  }

  const handleSubscriptionSuccess = () => {
    setPremium(true)
  }

  const handleEveningComplete = (reflection: string, wins: string[]) => {
    const today = new Date().toISOString().split("T")[0]
    saveSession({
      date: today,
      completedRituals: [],
      eveningReflection: reflection,
      eveningWins: wins,
    })
    setAppState("start-screen")
  }

  const handleRitualComplete = () => {
    if (!premium) {
      setShowUpgradePrompt(true)
    } else {
      setAppState("start-screen")
    }
  }

  if (isLoading) {
    return null
  }

  if (appState === "language-selection") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F5E6D3] via-[#F0DFC8] to-[#E8D5BA] p-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-[#D4C4B0] to-[#C9B8A3] rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-[#E8DFD0] to-[#D4C4B0] rounded-full blur-3xl animate-sunrise-glow" />
        </div>

        <Card className="w-full max-w-md p-12 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[32px] border-[#D4C4B0]/30 bg-white/95 backdrop-blur-sm relative z-10">
          <div className="text-center space-y-10">
            <div className="flex justify-center">
              <Image src="/ritmo-logo.png" alt="Ritmo" width={180} height={180} className="drop-shadow-sm" />
            </div>

            <div className="space-y-3">
              <p className="text-[#8B7355] text-base">Choose your language</p>
              <p className="text-sm text-[#A89580]">Выберите язык</p>
            </div>

            <div className="space-y-4 pt-2">
              <Button
                onClick={() => handleLanguageSelect("en")}
                className="w-full h-16 text-lg rounded-full shadow-[0_4px_20px_rgba(139,115,85,0.15)] hover:shadow-[0_6px_25px_rgba(139,115,85,0.25)] transition-all bg-gradient-to-r from-[#A89580] to-[#8B7355] hover:from-[#9A8670] hover:to-[#7D6549] text-white font-medium"
                size="lg"
              >
                English
              </Button>
              <Button
                onClick={() => handleLanguageSelect("ru")}
                className="w-full h-16 text-lg rounded-full shadow-[0_4px_20px_rgba(139,115,85,0.15)] hover:shadow-[0_6px_25px_rgba(139,115,85,0.25)] transition-all bg-gradient-to-r from-[#A89580] to-[#8B7355] hover:from-[#9A8670] hover:to-[#7D6549] text-white font-medium"
                size="lg"
              >
                Русский
              </Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  if (!language) return null

  if (appState === "welcome") {
    return <WelcomeScreen language={language} onContinue={handleWelcomeContinue} />
  }

  if (appState === "practice-selection") {
    return <PersonalizationSetup language={language} onComplete={handlePersonalizationComplete} />
  }

  if (appState === "start-screen") {
    return <StartScreen language={language} onStart={handleStartRitual} onProfile={() => setAppState("profile")} />
  }

  if (appState === "profile") {
    return (
      <ProfileScreen
        language={language}
        streak={calculateStreak()}
        isPremium={premium}
        onBack={() => setAppState("start-screen")}
        onUpgrade={() => setShowSubscriptionModal(true)}
        onSettings={() => setAppState("practice-selection")}
        onChangeLanguage={() => {
          setLanguage(null)
          setAppState("language-selection")
        }}
      />
    )
  }

  if (appState === "streak-dashboard") {
    return <StreakDashboard language={language} onClose={() => setAppState("start-screen")} />
  }

  if (appState === "evening-checkout") {
    return <EveningCheckout language={language} onComplete={handleEveningComplete} isPremium={premium} />
  }

  if (appState === "ritual-flow") {
    return (
      <>
        <RitualFlow
          language={language}
          selectedRituals={selectedRituals}
          onChangeLanguage={() => {
            setLanguage(null)
            setAppState("language-selection")
          }}
          onCustomize={() => setAppState("practice-selection")}
          onUpgrade={() => setShowSubscriptionModal(true)}
          onShowStreak={() => setAppState("streak-dashboard")}
          onShowEvening={() => setAppState("evening-checkout")}
          onComplete={handleRitualComplete}
          isPremium={premium}
        />
        <SubscriptionModal
          language={language}
          isOpen={showSubscriptionModal}
          onClose={() => setShowSubscriptionModal(false)}
          onSuccess={handleSubscriptionSuccess}
        />
        {showUpgradePrompt && (
          <UpgradePrompt
            language={language}
            onUpgrade={() => {
              setShowUpgradePrompt(false)
              setShowSubscriptionModal(true)
            }}
            onDismiss={() => {
              setShowUpgradePrompt(false)
              setAppState("start-screen")
            }}
          />
        )}
      </>
    )
  }

  return null
}

function RitualFlow({
  language,
  selectedRituals,
  onChangeLanguage,
  onCustomize,
  onUpgrade,
  onShowStreak,
  onShowEvening,
  onComplete,
  isPremium,
}: {
  language: Language
  selectedRituals: RitualType[]
  onChangeLanguage: () => void
  onCustomize: () => void
  onUpgrade: () => void
  onShowStreak: () => void
  onShowEvening: () => void
  onComplete: () => void
  isPremium: boolean
}) {
  const [currentStep, setCurrentStep] = useState(0)
  const [ritualData, setRitualData] = useState<{
    gratitudes?: string[]
    affirmations?: string[]
  }>({})
  const [isComplete, setIsComplete] = useState(false)
  const [streak, setStreak] = useState(1)

  useEffect(() => {
    console.log("[v0] RitualFlow: currentStep changed to:", currentStep)
    console.log("[v0] RitualFlow: current block:", ritualBlocks[currentStep]?.id)
  }, [currentStep])

  const allRitualBlocks = {
    water: WaterBlock,
    breathing: BreathingBlock,
    gratitude: AffirmationGratitudeBlock,
    affirmation: AffirmationGratitudeBlock,
    movement: MovementBlock,
    shower: ShowerBlock,
  }

  // Remove duplicate affirmation/gratitude blocks
  const uniqueRituals = selectedRituals.filter((ritual, index, self) => {
    if (ritual === "affirmation" || ritual === "gratitude") {
      // Only keep the first occurrence of affirmation or gratitude
      const firstAffirmationIndex = self.findIndex((r) => r === "affirmation" || r === "gratitude")
      return index === firstAffirmationIndex
    }
    return true
  })

  const ritualBlocks = uniqueRituals.map((id) => ({
    id,
    component: allRitualBlocks[id],
  }))

  const handleSkip = () => {
    console.log("[v0] RitualFlow: handleSkip called at step:", currentStep)
    if (currentStep < ritualBlocks.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      completeRitual()
    }
  }

  const completeRitual = () => {
    console.log("[v0] RitualFlow: completeRitual called")
    const today = new Date().toISOString().split("T")[0]
    saveSession({
      date: today,
      gratitudes: ritualData.gratitudes,
      affirmation: ritualData.affirmations?.[0],
      completedRituals: selectedRituals,
    })

    const newStreak = calculateStreak()
    setStreak(newStreak)

    const prefs = loadPreferences()
    if (prefs) {
      savePreferences({
        ...prefs,
        lastCompleted: today,
        streak: newStreak,
      })
    }

    setIsComplete(true)
  }

  const handleComplete = (data?: any) => {
    console.log("[v0] RitualFlow: handleComplete called")
    console.log("[v0] RitualFlow: - with data:", data)
    console.log("[v0] RitualFlow: - currentStep:", currentStep)
    console.log("[v0] RitualFlow: - current block:", ritualBlocks[currentStep]?.id)
    console.log("[v0] RitualFlow: - total blocks:", ritualBlocks.length)

    if (data) {
      setRitualData((prev) => {
        const newData = { ...prev, ...data }
        console.log("[v0] RitualFlow: updated ritualData:", newData)
        return newData
      })
    }

    if (currentStep < ritualBlocks.length - 1) {
      console.log("[v0] RitualFlow: moving to next step:", currentStep + 1)
      setCurrentStep(currentStep + 1)
    } else {
      console.log("[v0] RitualFlow: completing ritual")
      completeRitual()
    }
  }

  if (isComplete) {
    return <RitualComplete language={language} onRestart={onComplete} streak={streak} />
  }

  const CurrentBlock = ritualBlocks[currentStep].component
  const completedMorning = hasCompletedMorningRitual()
  const completedEvening = hasCompletedEveningCheckout()

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5E6D3] via-[#F0DFC8] to-[#E8D5BA]">
      <header className="border-b border-[#D4C4B0]/30 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/ritmo-logo.png" alt="Ritmo" width={40} height={40} className="drop-shadow-sm" />
            <h1 className="text-2xl font-serif text-[#8B7355]">
              {language === "en" ? "Morning Ritual" : "Утренний Ритуал"}
            </h1>
            {isPremium && <PremiumBadge language={language} />}
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onShowStreak}
              className="gap-1.5 rounded-full text-[#A89580] hover:text-[#8B7355] hover:bg-[#D4C4B0]/10"
            >
              <BarChart3 className="w-4 h-4" />
            </Button>
            {isPremium && !completedEvening && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onShowEvening}
                className="gap-1.5 rounded-full text-[#A89580] hover:text-[#8B7355] hover:bg-[#D4C4B0]/10"
              >
                <Moon className="w-4 h-4" />
              </Button>
            )}
            {!isPremium && (
              <Button
                variant="default"
                size="sm"
                onClick={onUpgrade}
                className="gap-1.5 rounded-full shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-[#A89580] to-[#8B7355] hover:from-[#9A8670] hover:to-[#7D6549] text-white"
              >
                <Sparkles className="w-4 h-4" />
                {language === "en" ? "Upgrade" : "Премиум"}
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={onCustomize}
              className="rounded-full text-[#A89580] hover:text-[#8B7355] hover:bg-[#D4C4B0]/10"
            >
              {language === "en" ? "Customize" : "Настроить"}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex gap-2 justify-center">
            {ritualBlocks.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === currentStep
                    ? "w-12 bg-gradient-to-r from-[#A89580] to-[#8B7355] shadow-sm"
                    : index < currentStep
                      ? "w-8 bg-[#A89580]/50"
                      : "w-8 bg-[#D4C4B0]/40"
                }`}
              />
            ))}
          </div>

          <CurrentBlock
            language={language}
            onSkip={handleSkip}
            onComplete={(data?: any) => {
              handleComplete(data)
            }}
          />
        </div>
      </main>
    </div>
  )
}
