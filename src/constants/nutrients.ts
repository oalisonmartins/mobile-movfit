import type { NutritionProgressKey } from "@/hooks/queries/nutrition/use-nutrition-progress"

export const MACRO_KEYS = ["proteins", "carbohydrates", "fats"] as const

export type MacroKey = (typeof MACRO_KEYS)[number]

export const MACRO_LABELS: Record<MacroKey, string> = {
  proteins: "Proteína",
  carbohydrates: "Carboidratos",
  fats: "Gordura",
}

export interface NutrientConfig {
  key: NutritionProgressKey
  label: string
  isLimit: boolean
}

export const SECONDARY_NUTRIENTS: NutrientConfig[] = [
  { key: "fibers", label: "Fibras", isLimit: false },
  { key: "total_sugars", label: "Açúcares totais", isLimit: true },
  { key: "added_sugars", label: "Açúcares adicionados", isLimit: true },
]
