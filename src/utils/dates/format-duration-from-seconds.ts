import { minutesToHours, secondsToMinutes } from "date-fns"

export const formatDurationFromSeconds = (seconds: number) => {
  const totalMinutes = secondsToMinutes(seconds)
  const hours = minutesToHours(totalMinutes)
  const minutes = totalMinutes % 60

  if (totalMinutes === 0) {
    return "< 1 min"
  }

  if (!hours) {
    return `${minutes} min`
  }

  return `${hours}h ${String(minutes).padStart(2, "0")}min`
}
