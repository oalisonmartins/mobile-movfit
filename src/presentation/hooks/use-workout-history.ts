import { useWorkoutHistory as useWorkoutHistoryStore } from "@/application/stores/workout-history"

export function useWorkoutHistory() {
  return useWorkoutHistoryStore(({ state }) => {
    return state.sessions
  })
}
