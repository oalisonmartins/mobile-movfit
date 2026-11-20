import type { ToneName } from "@/constants/theme"

export type MealStatus =
  | "done"
  | "partial"
  | "current"
  | "next"
  | "upcoming"
  | "missed"

export const MEAL_ON_TARGET_RATIO = 0.9

export const MEAL_CURRENT_WINDOW_IN_SECONDS = 2 * 60 * 60

export const MEAL_STATUS_LABELS: Record<MealStatus, string> = {
  done: "Concluída",
  partial: "Em andamento",
  current: "Agora",
  next: "Próxima",
  upcoming: "",
  missed: "Não registrada",
}

export const MEAL_STATUS_TONES: Record<MealStatus, ToneName> = {
  done: "success",
  partial: "brand",
  current: "brand",
  next: "neutral",
  upcoming: "neutral",
  missed: "warning",
}
