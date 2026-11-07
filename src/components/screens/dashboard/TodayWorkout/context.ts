import { createContext, useContext } from "react"
import type { WeekDay } from "@/enums/workout"
import type { WorkoutDay, WorkoutPlan } from "@/types/workout"

interface TodayWorkoutContextValue {
  plan: WorkoutPlan
  workoutDays: WorkoutDay[]
  today: WeekDay
  workoutDay: WorkoutDay | undefined
  isRestDay: boolean
}

export const TodayWorkoutContext = createContext<TodayWorkoutContextValue | null>(null)

export const useTodayWorkout = () => {
  const context = useContext(TodayWorkoutContext)

  if (!context) {
    throw new Error("useTodayWorkout must be used within TodayWorkout.Root")
  }

  return context
}
