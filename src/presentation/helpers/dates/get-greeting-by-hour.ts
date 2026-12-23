import { getHours } from "date-fns"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"

export function getGreetingByHour(date = nowInTimezone()) {
  const hour = getHours(date)

  if (hour >= 6 && hour < 12) {
    return "Bom dia"
  }
  if (hour >= 12 && hour < 18) {
    return "Boa tarde"
  }

  return "Boa noite"
}
