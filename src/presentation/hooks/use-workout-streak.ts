import { subDays } from "date-fns"
import { IS_WORKOUT_STREAK_API_ENABLED } from "@/constants/features"
import type { WorkoutStreak } from "@/domain/types/workout"
import { useActiveWorkoutPlan } from "@/presentation/hooks/data/workout/use-active-workout-plan"
import { useWorkoutPlanStreak } from "@/presentation/hooks/data/workout/use-workout-plan-streak"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { getWorkoutStreak } from "@/utils/workouts/get-workout-streak"
import { parseWorkoutPlanStreak } from "@/utils/workouts/parse-workout-plan-streak"
import { useWorkoutHistory } from "./use-workout-history"

const STREAK_LOOKBACK_IN_DAYS = 90

export const useWorkoutStreak = (): WorkoutStreak => {
  const history = useWorkoutHistory()
  const plan = useActiveWorkoutPlan()
  const today = nowInTimezone()

  const planStreak = useWorkoutPlanStreak({
    workoutPlanId: plan.data?.id ?? "",
    from: toApiDate(subDays(today, STREAK_LOOKBACK_IN_DAYS - 1)),
    to: toApiDate(today),
    enabled: IS_WORKOUT_STREAK_API_ENABLED,
  })

  if (planStreak.data) {
    return parseWorkoutPlanStreak(planStreak.data, today)
  }

  return getWorkoutStreak(history, today)
}
