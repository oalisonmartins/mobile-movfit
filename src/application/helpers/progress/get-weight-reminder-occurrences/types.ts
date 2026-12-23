import { WeekDay } from "@/shared/enums/week-day"

export type GetWeightReminderOccurrencesInput = {
  weekDay: WeekDay
  startsOn: string | null
  count: number
  from?: Date
}

export type GetAnchorInput = {
  weekDay: WeekDay
  startsOn: string | null
  from: Date
}
