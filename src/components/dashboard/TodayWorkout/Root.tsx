import type { ReactNode } from "react"
import { Panel } from "@/components/Panel"
import type { WorkoutDay, WorkoutPlan } from "@/types/workout"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"
import { TodayWorkoutContext } from "./context"

interface RootProps {
  plan: WorkoutPlan
  workoutDays: WorkoutDay[]
  children: ReactNode
}

export const Root = ({ plan, workoutDays, children }: RootProps) => {
  const today = getTodayWeekDay()
  const workoutDay = findWorkoutDay(workoutDays, today)
  const isRestDay = !workoutDay || workoutDay.isRest

  return (
    <TodayWorkoutContext.Provider value={{ plan, workoutDays, today, workoutDay, isRestDay }}>
      <Panel.Root>{children}</Panel.Root>
    </TodayWorkoutContext.Provider>
  )
}
