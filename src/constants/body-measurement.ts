import { UnitSystem } from "@/domain/enums/profile"

type Range = {
  min: number
  max: number
}

const MEASUREMENT_RANGES: Record<
  UnitSystem,
  Record<"weight" | "height" | "measure", Range>
> = {
  METRIC: {
    weight: { min: 20, max: 400 },
    height: { min: 100, max: 250 },
    measure: { min: 1, max: 300 },
  },
  IMPERIAL: {
    weight: { min: 44, max: 880 },
    height: { min: 39, max: 98 },
    measure: { min: 0.4, max: 118 },
  },
} as const

export { MEASUREMENT_RANGES, type Range }
