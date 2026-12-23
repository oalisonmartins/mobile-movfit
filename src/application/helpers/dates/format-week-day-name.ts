import { capitalize } from "@/shared/helpers/capitalize"
import { formatInTimezone } from "./format-in-timezone"

export function formatWeekDayName(date: Date) {
  return capitalize(formatInTimezone(date, "EEEE").replace("-feira", ""))
}
