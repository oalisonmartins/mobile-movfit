import type { IconName } from "@/components/common/Icon"

const SECONDS_PER_HOUR = 60 * 60
const BREAKFAST_END_IN_SECONDS = 10 * SECONDS_PER_HOUR
const DINNER_START_IN_SECONDS = 18 * SECONDS_PER_HOUR

export const pickMealIcon = (scheduledTimeInSeconds: number): IconName => {
  if (scheduledTimeInSeconds < BREAKFAST_END_IN_SECONDS) return "coffee"
  if (scheduledTimeInSeconds >= DINNER_START_IN_SECONDS) return "bowl"

  return "utensils"
}
