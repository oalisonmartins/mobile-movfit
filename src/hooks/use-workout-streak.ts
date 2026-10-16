import { getWorkoutStreak } from "@/utils/workouts/get-workout-streak"
import { useWorkoutHistory } from "./use-workout-history"

// TODO: calcular no backend quando existir rota de WorkoutSession (bestStreakInDays hoje é a sequência atual)
export const useWorkoutStreak = () => {
  const history = useWorkoutHistory()

  return getWorkoutStreak(history)
}
