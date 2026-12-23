import type { DayType } from "@/shared/enums/macro-target"
import type { MacroTargetValues } from "@/shared/types/macro-target"

export function getDayCalorieDelta(
  dayType: DayType,
  macroTarget: MacroTargetValues,
) {
  // biome-ignore format: ternário legível
  const dayTarget = dayType === "TRAINING"
    ? macroTarget.trainingDay
    : macroTarget.restDay

  if (!dayTarget) {
    return null
  }

  return dayTarget.calories - macroTarget.calories
}
