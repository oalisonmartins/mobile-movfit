import { WeekDay } from "@/domain/enums/workout"
import { WeeklySummary } from "@/domain/types/weekly-summary"
import { WorkoutSession } from "@/domain/types/workout-session"

export type WeekBar = number | null

export type SummarizeWeekInput = {
  summary: WeeklySummary
  workoutWeekDays: WeekDay[]
  sessions: WorkoutSession[]
}
