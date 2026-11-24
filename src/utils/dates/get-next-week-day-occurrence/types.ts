import { WeekDay } from "@/enums/workout"

export type GetNextWeekDayOccurrenceInput = {
  weekDay: WeekDay
  timeInSeconds: number
  from?: Date
}
