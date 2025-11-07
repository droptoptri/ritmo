"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { GripVertical } from "lucide-react"
import type { Language } from "@/lib/translations"
import Image from "next/image"

export type RitualType = "water" | "breathing" | "gratitude" | "affirmation" | "movement" | "shower"

interface PersonalizationSetupProps {
  language: Language
  onComplete: (selectedRituals: RitualType[]) => void
}

export function PersonalizationSetup({ language, onComplete }: PersonalizationSetupProps) {
  const [selectedRituals, setSelectedRituals] = useState<RitualType[]>([
    "water",
    "breathing",
    "gratitude",
    "movement",
    "shower",
  ])
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)

  const ritualOptions = {
    en: [
      { id: "water" as RitualType, label: "Hydration", description: "Start with warm water" },
      { id: "breathing" as RitualType, label: "Breathing", description: "Mindful breath work" },
      { id: "gratitude" as RitualType, label: "Affirmations & Gratitude", description: "Set intentions" },
      { id: "movement" as RitualType, label: "Movement", description: "Gentle stretching" },
      { id: "shower" as RitualType, label: "Contrast Shower", description: "Refresh yourself" },
    ],
    ru: [
      { id: "water" as RitualType, label: "Гидратация", description: "Начни с тёплой воды" },
      { id: "breathing" as RitualType, label: "Дыхание", description: "Осознанное дыхание" },
      { id: "gratitude" as RitualType, label: "Аффирмации и Благодарность", description: "Установи намерения" },
      { id: "movement" as RitualType, label: "Движение", description: "Мягкая растяжка" },
      { id: "shower" as RitualType, label: "Контрастный душ", description: "Освежись" },
    ],
  }

  const toggleRitual = (ritualId: RitualType) => {
    setSelectedRituals((prev) => (prev.includes(ritualId) ? prev.filter((id) => id !== ritualId) : [...prev, ritualId]))
  }

  const handleDragStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === index) return

    const newRituals = [...selectedRituals]
    const draggedItem = newRituals[draggedIndex]
    newRituals.splice(draggedIndex, 1)
    newRituals.splice(index, 0, draggedItem)
    setSelectedRituals(newRituals)
    setDraggedIndex(index)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
  }

  const handleContinue = () => {
    if (selectedRituals.length > 0) {
      onComplete(selectedRituals)
    }
  }

  const orderedOptions = selectedRituals
    .map((id) => ritualOptions[language].find((opt) => opt.id === id))
    .filter(Boolean) as typeof ritualOptions.en

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F5E6D3] via-[#F0DFC8] to-[#E8D5BA] p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-gradient-to-br from-[#D4C4B0] to-[#C9B8A3] rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-[#E8DFD0] to-[#D4C4B0] rounded-full blur-3xl animate-sunrise-glow" />
      </div>

      <Card className="w-full max-w-2xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[32px] border-[#D4C4B0]/30 bg-white/95 backdrop-blur-sm relative z-10">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <div className="flex justify-center mb-4">
              <Image src="/ritmo-logo.png" alt="Ritmo" width={80} height={80} className="drop-shadow-sm" />
            </div>
            <h2 className="text-4xl font-serif text-[#8B7355] text-balance">
              {language === "en" ? "Choose Your Rituals" : "Выбери свои ритуалы"}
            </h2>
            <p className="text-lg text-[#A89580] text-pretty leading-relaxed">
              {language === "en" ? "Select and arrange your morning practices" : "Выбери и расставь утренние практики"}
            </p>
            <p className="text-sm text-[#A89580]/70 italic">
              {language === "en" ? "Hold and drag to rearrange" : "Удерживай и перетаскивай"}
            </p>
          </div>

          <div className="grid gap-4 pt-4">
            {orderedOptions.map((ritual, index) => (
              <div
                key={ritual.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`flex items-start space-x-4 p-5 rounded-[24px] border-2 transition-all duration-300 cursor-move ${
                  draggedIndex === index
                    ? "opacity-50 scale-95"
                    : "hover:shadow-[0_4px_20px_rgba(139,115,85,0.12)] hover:border-[#C9B8A3] bg-gradient-to-r from-[#F5F1E8] to-[#EDE7DC] border-[#D4C4B0]/40"
                }`}
                onClick={() => toggleRitual(ritual.id)}
              >
                <GripVertical className="w-5 h-5 text-[#A89580]/50 mt-1 flex-shrink-0" />
                <Checkbox
                  id={ritual.id}
                  checked={selectedRituals.includes(ritual.id)}
                  onCheckedChange={() => toggleRitual(ritual.id)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <Label htmlFor={ritual.id} className="text-lg font-medium cursor-pointer text-[#8B7355]">
                    {ritual.label}
                  </Label>
                  <p className="text-sm text-[#A89580] mt-1">{ritual.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6">
            <Button
              onClick={handleContinue}
              disabled={selectedRituals.length === 0}
              className="w-full h-16 text-xl rounded-full shadow-[0_4px_20px_rgba(139,115,85,0.15)] hover:shadow-[0_6px_25px_rgba(139,115,85,0.25)] transition-all duration-300 bg-gradient-to-r from-[#A89580] to-[#8B7355] hover:from-[#9A8670] hover:to-[#7D6549] text-white font-medium"
              size="lg"
            >
              {language === "en" ? "Start My Ritual" : "Начать ритуал"}
            </Button>
            <p className="text-center text-sm text-[#A89580] mt-4">
              {language === "en"
                ? `${selectedRituals.length} practices selected`
                : `Выбрано практик: ${selectedRituals.length}`}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
