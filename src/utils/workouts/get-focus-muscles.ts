import { EMPHASIZED_MUSCLES } from "@/enums/workout"
import type { SetsByMuscle } from "@/types/training-volume"

const FOCUS_MUSCLES_LIMIT = 2

export const getFocusMuscles = (
  setsByMuscle: SetsByMuscle,
  limit = FOCUS_MUSCLES_LIMIT,
) =>
  EMPHASIZED_MUSCLES.filter(muscle => (setsByMuscle[muscle] ?? 0) > 0)
    .sort(
      (first, second) =>
        (setsByMuscle[second] ?? 0) - (setsByMuscle[first] ?? 0),
    )
    .slice(0, limit)
