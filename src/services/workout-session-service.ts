import { useWorkoutHistoryStore } from "@/stores/workout-history"
import type { WorkoutSession } from "@/types/workout-session"

export const workoutSessionService = {
  saveCompletedSession: (session: WorkoutSession) => {
    // TODO: enviar a sessão concluída ao back-end quando houver endpoint de sessões
    useWorkoutHistoryStore.getState().add(session)
  },
}
