import type { ReactNode } from "react"
import { Panel } from "@/components/common/Panel"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"
import { TodayWorkoutContext, type TodayWorkoutDayState } from "./context"

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => {
  const { data: plan } = useActiveWorkoutPlan()
  const { data: workoutDays = [] } = useWorkoutPlanDays(plan?.id ?? "")

  if (!plan) {
    return null
  }

  const today = getTodayWeekDay()
  const workoutDay = findWorkoutDay(workoutDays, today)
  const dayState: TodayWorkoutDayState =
    workoutDay && !workoutDay.isRest
      ? { isRestDay: false, workoutDay }
      : { isRestDay: true, workoutDay }

  return (
    <TodayWorkoutContext.Provider
      value={{ plan, workoutDays, today, ...dayState }}
    >
      <Panel.Root>{children}</Panel.Root>
    </TodayWorkoutContext.Provider>
  )
}
