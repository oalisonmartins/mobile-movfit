import type { SetsByMuscle, WeeklyGoalProgress } from "@/types/workout-volume"

export const getDoneSetsByMuscle = ({ muscles }: WeeklyGoalProgress) => {
  const setsByMuscle: SetsByMuscle = {}

  for (const row of muscles) {
    setsByMuscle[row.muscle] = row.doneSets
  }

  return setsByMuscle
}
