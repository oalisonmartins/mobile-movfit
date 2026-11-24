import { startOfISOWeek, subWeeks } from "date-fns"
import { useWeeklySummary as useWeeklySummaryQuery } from "@/hooks/queries/dashboard/use-weekly-summary"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { summarizeWeek } from "@/utils/dashboard/summarize-week"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"

export const useWeekSummaryData = (weekOffset: number) => {
  const weekStart = startOfISOWeek(subWeeks(nowInTimezone(), weekOffset))
  const query = useWeeklySummaryQuery(toApiDate(weekStart))
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const sessions = useWorkoutHistory()
  const trainingWeekDays = (planDays.data ?? [])
    .filter(day => !day.isRest)
    .map(day => day.weekDay)

  const summary = query.data
    ? summarizeWeek({ summary: query.data, trainingWeekDays, sessions })
    : null

  return { weekStart, query, summary }
}
