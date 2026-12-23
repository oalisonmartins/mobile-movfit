import { hoursToSeconds, minutesToSeconds } from "date-fns"

export function parseClockToSeconds(clock: string) {
  const [hours = 0, minutes = 0] = clock.split(":").map(Number)

  return hoursToSeconds(hours) + minutesToSeconds(minutes)
}
