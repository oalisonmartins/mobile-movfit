import { WeekDay } from "@/domain/enums/workout"

export type GetNextWeekDayOccurrenceInput = {
  weekDay: WeekDay
  timeInSeconds: number
  from?: Date
}
