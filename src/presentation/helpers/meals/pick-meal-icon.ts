import {
  BREAKFAST_END_IN_SECONDS,
  DINNER_START_IN_SECONDS,
} from "@/application/adapters/diet"
import { IconName } from "@/shared/types/icon"

export function pickMealIcon(scheduledTimeInSeconds: number): IconName {
  if (scheduledTimeInSeconds < BREAKFAST_END_IN_SECONDS) {
    return "coffee"
  }

  if (scheduledTimeInSeconds >= DINNER_START_IN_SECONDS) {
    return "bowl"
  }

  return "utensils"
}
