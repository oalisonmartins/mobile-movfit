import { WeekDay } from "@/shared/enums/week-day"

export type GetNextWeekDayOccurrenceInput = {
  weekDay: WeekDay
  timeInSeconds: number
  from?: Date
}
