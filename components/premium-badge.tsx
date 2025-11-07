import { Sparkles } from "lucide-react"

export function PremiumBadge({ language }: { language: "en" | "ru" }) {
  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
      <Sparkles className="w-4 h-4" />
      <span>{language === "en" ? "Premium" : "Премиум"}</span>
    </div>
  )
}
