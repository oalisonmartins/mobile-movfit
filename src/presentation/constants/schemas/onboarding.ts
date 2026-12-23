import { UnitSystem } from "@/application/adapters/profile"
import { BodyMeasurementRange } from "@/presentation/types/schemas/onboarding"

export const MEASUREMENT_RANGES = {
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
} satisfies Record<
  UnitSystem,
  Record<"weight" | "height" | "measure", BodyMeasurementRange>
>

export const STEP_PROFILE_FIELDS = {
  goal: { goal: true },
  body: {
    biologicalSex: true,
    birthDate: true,
    unitSystem: true,
    height: true,
    currentWeight: true,
    targetWeight: true,
  },
  routine: { activityLevel: true, timezone: true, locale: true },
} as const
