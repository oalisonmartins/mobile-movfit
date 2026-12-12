import { WEEK_DAYS } from "@/domain/enums/workout"
import { useHydrationProgress } from "@/presentation/hooks/data/hydration/use-hydration-progress"
import { useNutritionProgress } from "@/presentation/hooks/data/nutrition/use-nutrition-progress"
import { useActiveWorkoutPlan } from "@/presentation/hooks/data/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/presentation/hooks/data/workout/use-workout-plan-days"
import { useWorkoutStreak } from "@/presentation/hooks/use-workout-streak"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { clampProgress } from "@/utils/numbers/clamp-progress"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"
import { getTodayWeekDay } from "@/utils/workouts/get-today-week-day"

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

export const useDailyProgress = (): DailyProgress => {
  const today = toApiDate(nowInTimezone())
  const todayWeekDay = getTodayWeekDay()

  const nutrition = useNutritionProgress(today)
  const hydration = useHydrationProgress(today)
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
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

  const totalProgress = goals.reduce((total, goal) => total + goal.progress, 0)

  return {
    progress: totalProgress / goals.length,
    goalsReached: goals.filter(goal => goal.isReached).length,
    goalsCount: goals.length,
    hasData: true,
  }
}
