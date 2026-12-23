import { subDays } from "date-fns"
import { IS_WORKOUT_STREAK_API_ENABLED } from "@/application/constants/features"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { getWorkoutStreak } from "@/application/helpers/workouts/get-workout-streak"
import { parseWorkoutPlanStreak } from "@/application/helpers/workouts/parse-workout-plan-streak"
import { useGetActiveWorkoutPlan } from "@/application/hooks/data/workout/use-get-active-workout-plan"
import { useGetWorkoutPlanStreak } from "@/application/hooks/data/workout/use-get-workout-plan-streak"
import type { WorkoutStreak } from "@/shared/contracts/workout"
import { useWorkoutHistory } from "./use-workout-history"

const STREAK_LOOKBACK_IN_DAYS = 90

export function useWorkoutStreak(): WorkoutStreak {
  const history = useWorkoutHistory()
  const plan = useGetActiveWorkoutPlan()
  const today = nowInTimezone()

  const planStreak = useGetWorkoutPlanStreak({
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
