import { secondsToMinutes } from "date-fns"

export const formatTimerFromSeconds = (seconds: number) => {
  const minutes = secondsToMinutes(seconds)
  const remainingSeconds = seconds % 60

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`
}
