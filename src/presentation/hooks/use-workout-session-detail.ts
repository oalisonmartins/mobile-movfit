import { useWorkoutHistory } from "@/application/stores/workout-history"

export function useWorkoutSessionDetail(sessionId: string | undefined) {
  return useWorkoutHistory(({ state }) => {
    return state.sessions.find(session => {
      return session.id === sessionId
    })
  })
}
