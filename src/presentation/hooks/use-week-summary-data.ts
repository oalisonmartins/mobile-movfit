import { startOfISOWeek, subWeeks } from "date-fns"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { useGetWeeklySummary } from "@/application/hooks/data/dashboard/use-get-weekly-summary"
import { useGetActiveWorkoutPlan } from "@/application/hooks/data/workout/use-get-active-workout-plan"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { summarizeWeek } from "@/presentation/helpers/dashboard/summarize-week"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"

export function useWeekSummaryData(weekOffset: number) {
  const weekStart = startOfISOWeek(subWeeks(nowInTimezone(), weekOffset))
  const query = useGetWeeklySummary(toApiDate(weekStart))
  const plan = useGetActiveWorkoutPlan()
  const planDays = useGetWorkoutPlanDays(plan.data?.id ?? "")
  const sessions = useWorkoutHistory()
  const workoutWeekDays = (planDays.data ?? [])
    .filter(day => {
      return !day.isRest
    })
    .map(day => {
      return day.weekDay
    })

  const summary = query.data
    ? summarizeWeek({ summary: query.data, workoutWeekDays, sessions })
    : null

  return { weekStart, query, summary }
}
