import { useWorkoutHistoryStore } from "@/stores/workout-history"

export const useWorkoutHistory = () => {
  return useWorkoutHistoryStore(state => state.sessions)
}
