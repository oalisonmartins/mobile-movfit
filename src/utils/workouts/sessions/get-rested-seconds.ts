import { RestTimer } from "@/domain/types/workout-session"

export const getRestedSeconds = (restTimer: RestTimer, now: number) => {
  const restedUntil = Math.min(now, restTimer.endsAt)

  return Math.max(0, Math.round((restedUntil - restTimer.startedAt) / 1000))
}
