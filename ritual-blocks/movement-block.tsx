"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Activity, Check, SkipForward, Play, Square } from "lucide-react"
import { translations, type Language } from "@/lib/translations"

interface MovementBlockProps {
  language: Language
  onComplete: () => void
  onSkip?: () => void
}

export function MovementBlock({ language, onComplete, onSkip }: MovementBlockProps) {
  const [completed, setCompleted] = useState(false)
  const [selectedPose, setSelectedPose] = useState<number | null>(null)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [showInstructions, setShowInstructions] = useState(false)
  const t = translations[language].movement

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

  const handlePoseSelect = (index: number) => {
    setSelectedPose(index)
    setShowInstructions(true)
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

  const poseImages = [
    "/cat-cow-yoga-pose-illustration.jpg",
    "/sun-salutation-yoga-pose-illustration.jpg",
    "/downward-dog-yoga-pose-illustration.jpg",
    "/child-s-pose-yoga-illustration.jpg",
    "/person-walking-outdoors-illustration.jpg",
    "/person-stretching-freely-illustration.jpg",
  ]

  if (showInstructions && selectedPose !== null) {
    return (
      <Card className="p-8 shadow-lg">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <Activity className="w-10 h-10 text-primary" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-serif text-balance">{t.poses[selectedPose].name}</h2>
            <p className="text-muted-foreground text-lg">{t.poses[selectedPose].description}</p>
          </div>

          <img
            src={poseImages[selectedPose] || "/placeholder.svg"}
            alt={t.poses[selectedPose].name}
            className="w-full max-w-sm rounded-3xl shadow-md"
          />

          <div className="bg-muted/50 p-6 rounded-2xl max-w-md">
            <p className="text-sm leading-relaxed text-foreground/80">{t.poses[selectedPose].instructions}</p>
          </div>

          {!isTimerRunning && !completed && (
            <Button
              onClick={handleStartTimer}
              className="w-full max-w-sm h-14 text-lg rounded-full shadow-md hover:shadow-lg transition-all"
              size="lg"
            >
              <Play className="w-5 h-5 mr-2" />
              {t.startTimer}
            </Button>
          )}

          {isTimerRunning && (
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
              <p className="text-sm text-primary/70 italic">{translations[language].encouragement.keepGoing}</p>
            </div>
          )}
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-8 shadow-lg">
      <div className="flex flex-col items-center text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Activity className="w-10 h-10 text-primary" />
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-serif text-balance">{t.title}</h2>
          <p className="text-muted-foreground text-lg">{t.description}</p>
        </div>

        <div className="w-full max-w-md space-y-3">
          {t.poses.map((pose, index) => (
            <button
              key={index}
              onClick={() => handlePoseSelect(index)}
              className="w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left flex items-center gap-4 border-border hover:border-primary/50 hover:bg-muted/50 hover:shadow-md"
            >
              <img
                src={poseImages[index] || "/placeholder.svg"}
                alt={pose.name}
                className="w-16 h-16 rounded-xl object-cover bg-muted"
              />
              <div className="flex-1">
                <h3 className="font-medium text-base">{pose.name}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{pose.description}</p>
              </div>
            </button>
          ))}
        </div>

        {onSkip && (
          <Button variant="ghost" onClick={onSkip} className="gap-2 rounded-full">
            <SkipForward className="w-4 h-4" />
            {translations[language].skip}
          </Button>
        )}
      </div>
    </Card>
  )
}
