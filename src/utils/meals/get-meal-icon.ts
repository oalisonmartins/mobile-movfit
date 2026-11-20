import { secondsToHours } from "date-fns"
import {
  Coffee,
  Cookie,
  type LucideIcon,
  Sandwich,
  Utensils,
} from "lucide-react-native"

export const getMealIcon = (scheduledTimeInSeconds: number): LucideIcon => {
  const hour = secondsToHours(scheduledTimeInSeconds)

  if (hour < 10) {
    return Coffee
  }

  if (hour < 14) {
    return Utensils
  }

  if (hour < 18) {
    return Cookie
  }

  return Sandwich
}
