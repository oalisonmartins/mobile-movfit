import { FOCUS_MUSCLES_LIMIT } from "@/constants/workout/volume/focus-muscles"
import { EMPHASIZED_MUSCLES } from "@/domain/enums/workout"
import type { SetsByMuscle } from "@/domain/types/workout-volume"

export const getFocusMuscles = (
  setsByMuscle: SetsByMuscle,
  limit: number = FOCUS_MUSCLES_LIMIT,
) => {
  return EMPHASIZED_MUSCLES.filter(muscle => (setsByMuscle[muscle] ?? 0) > 0)
    .sort((a, b) => (setsByMuscle[b] ?? 0) - (setsByMuscle[a] ?? 0))
    .slice(0, limit)
}
