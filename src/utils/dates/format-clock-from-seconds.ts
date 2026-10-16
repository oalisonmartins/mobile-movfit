import { secondsToHours, secondsToMinutes } from "date-fns"

export const formatClockFromSeconds = (seconds: number) => {
  const hours = secondsToHours(seconds)
  const minutes = secondsToMinutes(seconds) % 60

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
}
