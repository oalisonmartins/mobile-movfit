import { WeekDay } from "@/enums/workout"
import { WeeklySummary } from "@/types/weekly-summary"
import { WorkoutSession } from "@/types/workout-session"

export type WeekBar = number | null

export type SummarizeWeekInput = {
  summary: WeeklySummary
  workoutWeekDays: WeekDay[]
  sessions: WorkoutSession[]
}
