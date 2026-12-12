import type { DayType } from "@/domain/enums/macro-target"
import type { MacroTargetValues } from "@/domain/types/macro-target"

export const getDayCalorieDelta = (
  dayType: DayType,
  macroTarget: MacroTargetValues,
) => {
  // biome-ignore format: ternário legível
  const dayTarget = dayType === "TRAINING"
    ? macroTarget.trainingDay
    : macroTarget.restDay

  if (!dayTarget) {
    return null
  }

  return dayTarget.calories - macroTarget.calories
}
