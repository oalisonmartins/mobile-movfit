import { WeeklySummary } from "@/application/contracts/weekly-summary"
import { WorkoutSession } from "@/shared/contracts/workout"
import { WeekDay } from "@/shared/enums/week-day"

export type WeekBar = number | null

export type SummarizeWeekInput = {
  summary: WeeklySummary
  workoutWeekDays: WeekDay[]
  sessions: WorkoutSession[]
}
