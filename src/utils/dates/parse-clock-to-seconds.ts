import { hoursToSeconds, minutesToSeconds } from "date-fns"

export const parseClockToSeconds = (clock: string) => {
  const [hours = 0, minutes = 0] = clock.split(":").map(Number)

  return hoursToSeconds(hours) + minutesToSeconds(minutes)
}
