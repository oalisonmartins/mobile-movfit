import type {
  SetsByMuscle,
  WeeklyGoalProgress,
} from "@/shared/types/workout-volume"

export function getDoneSetsByMuscle({ muscles }: WeeklyGoalProgress) {
  const setsByMuscle: SetsByMuscle = {}

  for (const row of muscles) {
    setsByMuscle[row.muscle] = row.doneSets
  }

  return setsByMuscle
}
