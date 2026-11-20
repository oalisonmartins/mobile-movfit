import { EMPHASIZED_MUSCLES } from "@/enums/workout"
import type { SetsByMuscle } from "@/types/training-volume"

export const sumSetsByMuscle = (setsByMuscleList: SetsByMuscle[]) => {
  const total: SetsByMuscle = {}

  for (const muscle of EMPHASIZED_MUSCLES) {
    const sets = setsByMuscleList.reduce(
      (sum, setsByMuscle) => sum + (setsByMuscle[muscle] ?? 0),
      0,
    )

    if (sets > 0) total[muscle] = sets
  }

  return total
}
