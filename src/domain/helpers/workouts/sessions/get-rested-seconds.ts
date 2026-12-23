import { RestTimer } from "@/shared/types/workout-session"

export function getRestedSeconds(restTimer: RestTimer, now: number) {
  const restedUntil = Math.min(now, restTimer.endsAt)

  return Math.max(0, Math.round((restedUntil - restTimer.startedAt) / 1000))
}
