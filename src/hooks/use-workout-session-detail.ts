import { useWorkoutHistory } from "@/stores/workout-history"

export const useWorkoutSessionDetail = (sessionId: string | undefined) => {
  return useWorkoutHistory(({ state }) =>
    state.sessions.find(session => session.id === sessionId),
  )
}
