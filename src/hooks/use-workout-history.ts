import { useWorkoutHistoryStore } from "@/stores/workout"

export const useWorkoutHistory = () => {
  return useWorkoutHistoryStore(state => state.sessions)
}
