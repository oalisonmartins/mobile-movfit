import { Coffee, Cookie, Sandwich, Utensils } from "lucide-react-native"

import type { IconComponent } from "@/components/Text"

const MEAL_TEMPLATES: Record<number, { name: string; time: string }[]> = {
  3: [
    { name: "Café da manhã", time: "07:00" },
    { name: "Almoço", time: "12:00" },
    { name: "Jantar", time: "19:30" },
  ],
  4: [
    { name: "Café da manhã", time: "07:00" },
    { name: "Almoço", time: "12:00" },
    { name: "Lanche", time: "16:00" },
    { name: "Jantar", time: "20:00" },
  ],
  5: [
    { name: "Café da manhã", time: "07:00" },
    { name: "Lanche da manhã", time: "10:00" },
    { name: "Almoço", time: "12:30" },
    { name: "Lanche da tarde", time: "16:00" },
    { name: "Jantar", time: "20:00" },
  ],
  6: [
    { name: "Café da manhã", time: "07:00" },
    { name: "Lanche da manhã", time: "10:00" },
    { name: "Almoço", time: "12:30" },
    { name: "Lanche da tarde", time: "16:00" },
    { name: "Jantar", time: "19:30" },
    { name: "Ceia", time: "22:00" },
  ],
}

export const defaultMeals = (mealsPerDay: number) =>
  MEAL_TEMPLATES[Math.min(6, Math.max(3, mealsPerDay))] ?? MEAL_TEMPLATES[4]

export const mealIcon = (scheduledTimeInSeconds: number): IconComponent => {
  const hour = Math.floor(scheduledTimeInSeconds / 3600)
  if (hour < 10) return Coffee
  if (hour < 14) return Utensils
  if (hour < 18) return Cookie
  return Sandwich
}

/** Máscara HH:MM */
export const maskClock = (value: string) => {
  const d = value.replace(/\D/g, "").slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}:${d.slice(2)}` : d
}

export const isValidClock = (value: string) => {
  const m = /^(\d{2}):(\d{2})$/.exec(value)
  return !!m && Number(m[1]) < 24 && Number(m[2]) < 60
}
