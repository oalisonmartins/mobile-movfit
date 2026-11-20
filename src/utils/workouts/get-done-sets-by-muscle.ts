import type { SetsByMuscle, WeeklyGoalProgress } from "@/types/training-volume"

export const getDoneSetsByMuscle = ({ muscles }: WeeklyGoalProgress) => {
  const setsByMuscle: SetsByMuscle = {}

  for (const row of muscles) {
    setsByMuscle[row.muscle] = row.doneSets
  }

  return setsByMuscle
}
