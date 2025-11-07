"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Wind, Check, SkipForward, Volume2, VolumeX } from "lucide-react"
import { translations, type Language } from "@/lib/translations"

interface BreathingBlockProps {
  language: Language
  onComplete: () => void
  onSkip?: () => void
}

type BreathingType = "box" | "calm" | "wimhof" | "dmt"

export function BreathingBlock({ language, onComplete, onSkip }: BreathingBlockProps) {
  const [selectedType, setSelectedType] = useState<BreathingType | null>(null)
  const [isBreathing, setIsBreathing] = useState(false)
  const [breathCount, setBreathCount] = useState(0)
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [completed, setCompleted] = useState(false)
  const [encouragement, setEncouragement] = useState("")
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const t = translations[language].breathing

  const breathingPatterns = {
    box: {
      phases: [
        { name: "inhale" as const, duration: 4000 },
        { name: "hold" as const, duration: 4000 },
        { name: "exhale" as const, duration: 4000 },
        { name: "hold" as const, duration: 4000 },
      ],
      totalBreaths: 5,
    },
    calm: {
      phases: [
        { name: "inhale" as const, duration: 4000 },
        { name: "hold" as const, duration: 7000 },
        { name: "exhale" as const, duration: 8000 },
      ],
      totalBreaths: 5,
    },
    wimhof: {
      phases: [
        { name: "inhale" as const, duration: 2000 },
        { name: "exhale" as const, duration: 1500 },
      ],
      totalBreaths: 30,
    },
    dmt: {
      phases: [
        { name: "inhale" as const, duration: 3000 },
        { name: "exhale" as const, duration: 2000 },
      ],
      totalBreaths: 20,
    },
  }

  useEffect(() => {
    audioRef.current = new Audio("/calm-ambient.mp3")
    audioRef.current.loop = true
    audioRef.current.volume = 0.3

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch(() => {
          console.log("[v0] Audio playback failed - user interaction required")
        })
      }
      setIsMusicPlaying(!isMusicPlaying)
    }
  }

  useEffect(() => {
    if (!isBreathing || completed || !selectedType) return

    const pattern = breathingPatterns[selectedType]
    let currentPhaseIndex = 0

    const cyclePhase = () => {
      setPhase(pattern.phases[currentPhaseIndex].name)

      setTimeout(() => {
        currentPhaseIndex = (currentPhaseIndex + 1) % pattern.phases.length

        if (currentPhaseIndex === 0) {
          setBreathCount((prev) => {
            const newCount = prev + 1
            if (newCount === Math.floor(pattern.totalBreaths / 2)) {
              setEncouragement(translations[language].encouragement.youreDoingGreat)
            }
            if (newCount >= pattern.totalBreaths) {
              setCompleted(true)
              setIsBreathing(false)
              setEncouragement(translations[language].encouragement.beautifulWork)
              if (audioRef.current) {
                audioRef.current.pause()
                setIsMusicPlaying(false)
              }
              setTimeout(() => {
                onComplete()
              }, 1500)
            }
            return newCount
          })
        }

        if (breathCount < pattern.totalBreaths - 1) {
          cyclePhase()
        }
      }, pattern.phases[currentPhaseIndex].duration)
    }

    cyclePhase()
  }, [isBreathing, breathCount, completed, onComplete, selectedType, language])

  const phaseText = {
    en: {
      inhale: "Breathe In",
      hold: "Hold",
      exhale: "Breathe Out",
    },
    ru: {
      inhale: "Вдох",
      hold: "Задержи",
      exhale: "Выдох",
    },
  }

  if (!selectedType) {
    return (
      <Card className="p-8 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50/30 via-transparent to-blue-50/20 animate-pulse-slow pointer-events-none" />

        <div className="relative flex flex-col items-center text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sky-100 to-blue-100 flex items-center justify-center shadow-md">
            <Wind className="w-10 h-10 text-sky-600" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-serif">{t.title}</h2>
            <p className="text-muted-foreground text-lg">{t.chooseType}</p>
            <p className="text-sm text-primary/60 italic pt-1">{translations[language].encouragement.takeYourTime}</p>
          </div>

          <div className="w-full max-w-md space-y-3">
            {(Object.keys(breathingPatterns) as BreathingType[]).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className="w-full p-4 rounded-3xl border-2 border-sand-200 bg-white/50 hover:border-primary/50 hover:bg-sand-50/50 hover:shadow-md transition-all text-left"
              >
                <h3 className="font-medium text-lg">{t.types[type].name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{t.types[type].description}</p>
              </button>
            ))}
          </div>

          {onSkip && (
            <Button variant="ghost" onClick={onSkip} className="gap-2 rounded-full text-muted-foreground">
              <SkipForward className="w-4 h-4" />
              {translations[language].skip}
            </Button>
          )}
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-8 shadow-lg relative overflow-hidden">
      <div
        className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-1000 ${
          isBreathing && !completed ? "opacity-20" : "opacity-0"
        }`}
      >
        <div
          className={`w-64 h-64 rounded-full bg-gradient-to-br from-sky-200 to-blue-200 transition-transform duration-[4000ms] ${
            phase === "inhale" ? "scale-100" : phase === "hold" ? "scale-100" : "scale-50"
          }`}
        />
      </div>

      <div className="relative flex flex-col items-center text-center space-y-6">
        <div
          className={`w-24 h-24 rounded-full bg-gradient-to-br from-sky-100 to-blue-100 flex items-center justify-center transition-all duration-1000 shadow-md ${
            isBreathing && !completed ? "scale-125 shadow-lg" : ""
          } ${completed ? "scale-110 bg-gradient-to-br from-emerald-100 to-teal-100" : ""}`}
        >
          {completed ? <Check className="w-12 h-12 text-emerald-700" /> : <Wind className="w-12 h-12 text-sky-600" />}
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-serif">{t.title}</h2>
          <p className="text-muted-foreground text-lg">{t.types[selectedType].name}</p>
        </div>

        {isBreathing && !completed && (
          <div className="py-4">
            <p className="text-4xl font-serif text-primary mb-2">{phaseText[language][phase]}</p>
            <p className="text-sm text-muted-foreground">
              {breathCount + 1} / {breathingPatterns[selectedType].totalBreaths}
            </p>
            {encouragement && (
              <p className="text-sm text-primary/70 mt-3 italic animate-in fade-in duration-500">{encouragement}</p>
            )}
          </div>
        )}

        {!isBreathing && !completed && (
          <div className="pt-4 w-full max-w-sm space-y-3">
            <Button
              onClick={() => {
                setIsBreathing(true)
                toggleMusic()
              }}
              className="w-full h-14 text-lg rounded-full shadow-md hover:shadow-lg transition-all"
              size="lg"
            >
              {t.prompt}
            </Button>
            {onSkip && (
              <Button variant="ghost" onClick={onSkip} className="w-full gap-2 rounded-full text-muted-foreground">
                <SkipForward className="w-4 h-4" />
                {translations[language].skip}
              </Button>
            )}
          </div>
        )}

        {isBreathing && !completed && (
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMusic}
            className="absolute top-4 right-4 rounded-full w-10 h-10 p-0"
          >
            {isMusicPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </Button>
        )}

        {completed && encouragement && (
          <p className="text-lg text-primary font-medium animate-in fade-in duration-500">{encouragement}</p>
        )}
      </div>
    </Card>
  )
}
