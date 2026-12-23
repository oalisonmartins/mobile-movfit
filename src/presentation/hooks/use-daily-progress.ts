import { pickProgress } from "@/application/adapters/nutrition"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { findWorkoutDay } from "@/application/helpers/workouts/find-workout-day"
import { getTodayWeekDay } from "@/application/helpers/workouts/get-today-week-day"
import { useGetHydrationProgress } from "@/application/hooks/data/hydration/use-get-hydration-progress"
import { useGetNutritionProgress } from "@/application/hooks/data/nutrition/use-get-nutrition-progress"
import { useGetActiveWorkoutPlan } from "@/application/hooks/data/workout/use-get-active-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { useWorkoutStreak } from "@/presentation/hooks/use-workout-streak"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import { clampProgress } from "@/shared/helpers/numbers/clamp-progress"

const CALORIES_GOAL_RATIO = 0.9

interface DailyGoal {
  progress: number
  isReached: boolean
}

export interface DailyProgress {
  progress: number
  goalsReached: number
  goalsCount: number
  hasData: boolean
}

export function useDailyProgress(): DailyProgress {
  const today = toApiDate(nowInTimezone())
  const todayWeekDay = getTodayWeekDay()

  const nutrition = useGetNutritionProgress(today)
  const hydration = useGetHydrationProgress(today)
  const plan = useGetActiveWorkoutPlan()
  const planDays = useGetWorkoutPlanDays(plan.data?.id ?? "")
  const streak = useWorkoutStreak()

  const goals: DailyGoal[] = []

  const calories = pickProgress(nutrition.data, "calories")

  if (calories && calories.target > 0) {
    const caloriesProgress = calories.consumed / calories.target

    goals.push({
      progress: clampProgress(caloriesProgress / CALORIES_GOAL_RATIO),
      isReached: caloriesProgress >= CALORIES_GOAL_RATIO,
    })
  }

  if (hydration.data && hydration.data.targetConsumption > 0) {
    const hydrationProgress = hydration.data.totalConsumed.inPercentage

    goals.push({
      progress: clampProgress(hydrationProgress),
      isReached: hydrationProgress >= 1,
    })
  }

  const todayWorkoutDay = findWorkoutDay(planDays.data, todayWeekDay)

  if (todayWorkoutDay && !todayWorkoutDay.isRest) {
    const hasTrainedToday =
      streak.week[WEEK_DAYS.indexOf(todayWeekDay)] ?? false

    goals.push({
      progress: hasTrainedToday ? 1 : 0,
      isReached: hasTrainedToday,
    })
  }

  if (goals.length === 0) {
    return { progress: 0, goalsReached: 0, goalsCount: 0, hasData: false }
  }

  const totalProgress = goals.reduce((total, goal) => {
    return total + goal.progress
  }, 0)

  return {
    progress: totalProgress / goals.length,
    goalsReached: goals.filter(goal => {
      return goal.isReached
    }).length,
    goalsCount: goals.length,
    hasData: true,
  }
}
