import { tz } from "@date-fns/tz"
import {
  differenceInHours,
  differenceInMinutes,
  format,
  isToday,
  isYesterday,
} from "date-fns"
import { formatTime } from "./format-time"
import { getDateFnsLocale } from "./get-date-fns-locale"
import { getTimezone } from "./get-timezone"

export const formatRelativeTime = (date: Date | string) => {
  const timezone = getTimezone()
  const now = new Date()
  const minutesAgo = differenceInMinutes(now, date)

  if (minutesAgo < 1) {
    return "agora"
  }

  if (minutesAgo < 60) {
    return `há ${minutesAgo} min`
  }

  if (isToday(date, { in: tz(timezone) })) {
    return `há ${differenceInHours(now, date)} h`
  }

  if (isYesterday(date, { in: tz(timezone) })) {
    return `Ontem às ${formatTime(date)}`
  }

  const day = format(date, "P", {
    locale: getDateFnsLocale(),
    in: tz(timezone),
  })

  return `${day} às ${formatTime(date)}`
}
