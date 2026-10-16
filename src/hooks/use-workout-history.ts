import { useWorkoutHistoryStore } from "@/stores/workout"

// TODO: o backend tem o modelo WorkoutSession, mas nenhuma rota; enquanto isso o histórico fica salvo no aparelho
export const useWorkoutHistory = () => {
  return useWorkoutHistoryStore(state => state.history)
}
