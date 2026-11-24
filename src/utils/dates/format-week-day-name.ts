import { capitalize } from "@/utils/capitalize"
import { formatInTimezone } from "./format-in-timezone"

export const formatWeekDayName = (date: Date) => {
  return capitalize(formatInTimezone(date, "EEEE").replace("-feira", ""))
}
