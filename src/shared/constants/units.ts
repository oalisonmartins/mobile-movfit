import type { UnitSystem } from "@/shared/enums/profile"

export interface UnitLabels {
  weight: string
  length: string
  volume: string
  foodAmount: string
}

export const UNIT_LABELS: Record<UnitSystem, UnitLabels> = {
  METRIC: { weight: "kg", length: "cm", volume: "ml", foodAmount: "g" },
  IMPERIAL: { weight: "lb", length: "in", volume: "fl oz", foodAmount: "oz" },
}

export const DEFAULT_UNIT_SYSTEM: UnitSystem = "METRIC"

export const DEFAULT_WEIGHT_INCREMENT: Record<UnitSystem, number> = {
  METRIC: 2.5,
  IMPERIAL: 5,
}

export const KILOGRAMS_PER_POUND = 0.45359237

export const GRAMS_PER_OUNCE = 28.349523125
