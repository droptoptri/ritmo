"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Check, Star, Sparkles } from "lucide-react"
import type { Language } from "@/lib/translations"
import { SUBSCRIPTION_PRICES, getPremiumFeatures, saveSubscription } from "@/lib/subscription"
import { getTelegramWebApp, isTelegramWebApp } from "@/lib/telegram"

interface SubscriptionModalProps {
  language: Language
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
}

export function SubscriptionModal({ language, isOpen, onClose, onSuccess }: SubscriptionModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly">("monthly")

  const content = {
    en: {
      title: "Upgrade to Premium",
      subtitle: "Unlock the full potential of your morning ritual",
      monthly: "Monthly",
      yearly: "Yearly",
      save: "Save 17%",
      stars: "Stars",
      features: "Premium Features",
      subscribe: "Subscribe Now",
      cancel: "Maybe Later",
      processing: "Processing...",
      success: "Welcome to Premium!",
      error: "Payment failed. Please try again.",
    },
    ru: {
      title: "Премиум подписка",
      subtitle: "Раскрой полный потенциал утреннего ритуала",
      monthly: "Месяц",
      yearly: "Год",
      save: "Скидка 17%",
      stars: "Звёзд",
      features: "Премиум функции",
      subscribe: "Подписаться",
      cancel: "Может позже",
      processing: "Обработка...",
      success: "Добро пожаловать в Премиум!",
      error: "Ошибка оплаты. Попробуй снова.",
    },
  }

  const t = content[language]
  const features = getPremiumFeatures(language)

  const handleSubscribe = async () => {
    setIsProcessing(true)

    try {
      const webApp = getTelegramWebApp()
      const price = selectedPlan === "monthly" ? SUBSCRIPTION_PRICES.monthly : SUBSCRIPTION_PRICES.yearly

      if (webApp && isTelegramWebApp()) {
        // In production, you would create an invoice link through your backend
        // For now, we'll simulate the payment flow
        webApp.HapticFeedback.impactOccurred("medium")

        // Simulate payment processing
        await new Promise((resolve) => setTimeout(resolve, 2000))

        // Save subscription
        const expiresAt = new Date()
        expiresAt.setMonth(expiresAt.getMonth() + (selectedPlan === "monthly" ? 1 : 12))

        saveSubscription({
          tier: "premium",
          expiresAt: expiresAt.toISOString(),
          purchasedAt: new Date().toISOString(),
        })

        webApp.HapticFeedback.notificationOccurred("success")
        webApp.showAlert(t.success, () => {
          onSuccess?.()
          onClose()
        })
      } else {
        // For web preview, just activate premium
        const expiresAt = new Date()
        expiresAt.setMonth(expiresAt.getMonth() + (selectedPlan === "monthly" ? 1 : 12))

        saveSubscription({
          tier: "premium",
          expiresAt: expiresAt.toISOString(),
          purchasedAt: new Date().toISOString(),
        })

        alert(t.success)
        onSuccess?.()
        onClose()
      }
    } catch (error) {
      console.error("[v0] Subscription error:", error)
      const webApp = getTelegramWebApp()
      if (webApp) {
        webApp.HapticFeedback.notificationOccurred("error")
        webApp.showAlert(t.error)
      } else {
        alert(t.error)
      }
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <DialogTitle className="text-center text-2xl font-serif">{t.title}</DialogTitle>
          <p className="text-center text-muted-foreground text-sm">{t.subtitle}</p>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          <div className="grid grid-cols-2 gap-3">
            <Card
              className={`p-4 cursor-pointer transition-all ${
                selectedPlan === "monthly" ? "border-primary bg-primary/5" : "border-border"
              }`}
              onClick={() => setSelectedPlan("monthly")}
            >
              <div className="text-center space-y-2">
                <div className="text-sm font-medium">{t.monthly}</div>
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="text-2xl font-serif">{SUBSCRIPTION_PRICES.monthly}</span>
                </div>
                <div className="text-xs text-muted-foreground">{t.stars}</div>
              </div>
            </Card>

            <Card
              className={`p-4 cursor-pointer transition-all relative ${
                selectedPlan === "yearly" ? "border-primary bg-primary/5" : "border-border"
              }`}
              onClick={() => setSelectedPlan("yearly")}
            >
              <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                {t.save}
              </div>
              <div className="text-center space-y-2">
                <div className="text-sm font-medium">{t.yearly}</div>
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="text-2xl font-serif">{SUBSCRIPTION_PRICES.yearly}</span>
                </div>
                <div className="text-xs text-muted-foreground">{t.stars}</div>
              </div>
            </Card>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-medium">{t.features}</div>
            <div className="space-y-2">
              {features[language].map((feature, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <Button onClick={handleSubscribe} disabled={isProcessing} className="w-full h-12 text-base" size="lg">
              {isProcessing ? t.processing : t.subscribe}
            </Button>
            <Button onClick={onClose} variant="ghost" className="w-full" size="lg">
              {t.cancel}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
