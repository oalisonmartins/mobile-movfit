import { useWorkoutHistory as useWorkoutHistoryStore } from "@/presentation/stores/workout-history"

export const useWorkoutHistory = () => {
  return useWorkoutHistoryStore(({ state }) => state.sessions)
}
