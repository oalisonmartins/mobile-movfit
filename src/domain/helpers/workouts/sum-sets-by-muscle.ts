import { EMPHASIZED_MUSCLES } from "@/shared/enums/workout"
import type { SetsByMuscle } from "@/shared/types/workout-volume"

export function sumSetsByMuscle(setsByMuscleList: SetsByMuscle[]) {
  const total: SetsByMuscle = {}

  for (const muscle of EMPHASIZED_MUSCLES) {
    const sets = setsByMuscleList.reduce((sum, setsByMuscle) => {
      return sum + (setsByMuscle[muscle] ?? 0)
    }, 0)

    if (sets > 0) {
      total[muscle] = sets
    }
  }

  return total
}
