import {
  HYDRATION_PACE_END_IN_SECONDS,
  HYDRATION_PACE_START_IN_SECONDS,
} from "@/application/constants/notifications/reminders"

export function getExpectedShare(timeInSeconds: number) {
  const elapsedShare =
    (timeInSeconds - HYDRATION_PACE_START_IN_SECONDS) /
    (HYDRATION_PACE_END_IN_SECONDS - HYDRATION_PACE_START_IN_SECONDS)

  return Math.min(Math.max(elapsedShare, 0), 1)
}
