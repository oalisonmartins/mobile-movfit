import { FOCUS_MUSCLES_LIMIT } from "@/domain/constants/workout/volume/focus-muscles"
import { EMPHASIZED_MUSCLES } from "@/shared/enums/workout"
import type { SetsByMuscle } from "@/shared/types/workout-volume"

export function getFocusMuscles(
  setsByMuscle: SetsByMuscle,
  limit: number = FOCUS_MUSCLES_LIMIT,
) {
  return EMPHASIZED_MUSCLES.filter(muscle => {
    return (setsByMuscle[muscle] ?? 0) > 0
  })
    .sort((a, b) => {
      return (setsByMuscle[b] ?? 0) - (setsByMuscle[a] ?? 0)
    })
    .slice(0, limit)
}
