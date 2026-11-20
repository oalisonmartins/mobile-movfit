import { createContext, useContext } from "react"
import type { WeekDay } from "@/enums/workout"
import type { WorkoutDay, WorkoutPlan } from "@/types/workout"

export type TodayWorkoutDayState =
  | { isRestDay: true; workoutDay: WorkoutDay | undefined }
  | { isRestDay: false; workoutDay: WorkoutDay }

interface TodayWorkoutBaseContextValue {
  plan: WorkoutPlan
  workoutDays: WorkoutDay[]
  today: WeekDay
}

type TodayWorkoutContextValue = TodayWorkoutBaseContextValue &
  TodayWorkoutDayState

export const TodayWorkoutContext =
  createContext<TodayWorkoutContextValue | null>(null)

export const useTodayWorkout = () => {
  const context = useContext(TodayWorkoutContext)

  if (!context) {
    throw new Error("useTodayWorkout must be used within TodayWorkout.Root")
  }

  return context
}
