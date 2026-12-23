import { MealTemplate } from "@/domain/types/meal-template"

export const MIN_MEALS_PER_DAY = 3

export const MAX_MEALS_PER_DAY = 6

export const DEFAULT_MEALS_PER_DAY = 4

export const MEAL_TEMPLATES: Record<number, MealTemplate[]> = {
  3: [
    { name: "Café da manhã", time: "07:00" },
    { name: "Almoço", time: "12:00" },
    { name: "Jantar", time: "19:30" },
  ],
  4: [
    { name: "Café da manhã", time: "07:00" },
    { name: "Almoço", time: "12:00" },
    { name: "Lanche da tarde", time: "16:00" },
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

export const SECONDS_PER_HOUR = 60 * 60
export const BREAKFAST_END_IN_SECONDS = 10 * SECONDS_PER_HOUR
export const DINNER_START_IN_SECONDS = 18 * SECONDS_PER_HOUR
