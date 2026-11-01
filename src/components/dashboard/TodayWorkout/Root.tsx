import type { ReactNode } from "react"
import { Panel } from "@/components/Panel"
import type { WorkoutPlan } from "@/types/workout"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"
import { TodayWorkoutContext } from "./context"

interface RootProps {
  plan: WorkoutPlan
  children: ReactNode
}

export const Root = ({ plan, children }: RootProps) => {
  const today = getTodayWeekDay()
  const workoutDay = findWorkoutDay(plan, today)
  const isRestDay = !workoutDay || workoutDay.isRest

  return (
    <TodayWorkoutContext.Provider value={{ plan, today, workoutDay, isRestDay }}>
      <Panel.Container>{children}</Panel.Container>
    </TodayWorkoutContext.Provider>
  )
}
