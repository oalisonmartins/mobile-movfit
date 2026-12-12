import { useMemo } from "react"
import type { Reminder } from "@/domain/types/reminder"
import { useActiveWorkoutPlan } from "@/presentation/hooks/data/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/presentation/hooks/data/workout/use-workout-plan-days"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { toApiDate } from "@/utils/dates/to-api-date"
import { buildWorkoutReminders } from "@/utils/notifications/reminders/build-workout-reminders"
import type { RemindersInput } from "./types"

const NO_REMINDERS: Reminder[] = []

export const useWorkoutReminders = ({ isEnabled, from }: RemindersInput) => {
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const sessions = useWorkoutHistory()

  const today = toApiDate(from)
  const hasWorkedOutToday = sessions.some(
    session =>
      session.completedAt !== null &&
      toApiDate(new Date(session.completedAt)) === today,
  )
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
