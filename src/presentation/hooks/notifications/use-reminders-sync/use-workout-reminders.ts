import { useMemo } from "react"
import type { Reminder } from "@/application/contracts/reminder"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { useGetActiveWorkoutPlan } from "@/application/hooks/data/workout/use-get-active-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { buildWorkoutReminders } from "@/presentation/helpers/notifications/reminders/build-workout-reminders"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import type { RemindersInput } from "./types"

const NO_REMINDERS: Reminder[] = []

export function useWorkoutReminders({ isEnabled, from }: RemindersInput) {
  const plan = useGetActiveWorkoutPlan()
  const planDays = useGetWorkoutPlanDays(plan.data?.id ?? "")
  const sessions = useWorkoutHistory()

  const today = toApiDate(from)
  const hasWorkedOutToday = sessions.some(session => {
    return (
      session.completedAt !== null &&
      toApiDate(new Date(session.completedAt)) === today
    )
  })
  const workoutDays = planDays.data
  const isReady =
    !isEnabled || (plan.isSuccess && (plan.data === null || planDays.isSuccess))

  const reminders = useMemo(() => {
    if (!isEnabled || !workoutDays) {
      return NO_REMINDERS
    }

    return buildWorkoutReminders({ workoutDays, hasWorkedOutToday, from })
  }, [isEnabled, workoutDays, hasWorkedOutToday, from])

  return { reminders, isReady }
}
