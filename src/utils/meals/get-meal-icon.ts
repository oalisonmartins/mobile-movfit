import { secondsToHours } from "date-fns"
import { Coffee, Cookie, Sandwich, Utensils } from "lucide-react-native"
import type { IconComponent } from "@/components/Text"

export const getMealIcon = (scheduledTimeInSeconds: number): IconComponent => {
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
