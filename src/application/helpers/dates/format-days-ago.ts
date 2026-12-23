import { tz } from "@date-fns/tz"
import { differenceInCalendarDays } from "date-fns"
import { DAYS_IN_WEEK } from "@/shared/constants/dates/days-in-week"
import { MAX_RELATIVE_DAYS } from "@/shared/constants/dates/max-relative-days"
import { formatAsShortDate } from "./format-as-short-date"
import { getTimezone } from "./get-timezone"

export function formatDaysAgo(date: Date | string) {
  const daysAgo = differenceInCalendarDays(new Date(), date, {
    in: tz(getTimezone()),
  })

  if (daysAgo <= 0) {
    return "Hoje"
  }
  if (daysAgo === 1) {
    return "Ontem"
  }
  if (daysAgo < DAYS_IN_WEEK) {
    return `Há ${daysAgo} dias`
  }
  if (daysAgo <= MAX_RELATIVE_DAYS) {
    const weeksAgo = Math.floor(daysAgo / DAYS_IN_WEEK)
    // biome-ignore format: ternário legível
    return weeksAgo === 1
      ? "Há 1 semana"
      : `Há ${weeksAgo} semanas`
  }

  return formatAsShortDate(new Date(date))
}
