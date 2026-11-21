import { useWorkoutHistoryStore } from "@/stores/workout-history"

export const useWorkoutSessionDetail = (sessionId: string | undefined) => {
  return useWorkoutHistoryStore(state =>
    state.sessions.find(session => session.id === sessionId),
  )
}
