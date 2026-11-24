import type { IconName } from "@/components/shared/icon"
import {
  BREAKFAST_END_IN_SECONDS,
  DINNER_START_IN_SECONDS,
} from "@/constants/meals"

export const pickMealIcon = (scheduledTimeInSeconds: number): IconName => {
  if (scheduledTimeInSeconds < BREAKFAST_END_IN_SECONDS) {
    return "coffee"
  }

  if (scheduledTimeInSeconds >= DINNER_START_IN_SECONDS) {
    return "bowl"
  }

  return "utensils"
}
