import { useWorkoutSession } from "@/presentation/stores/workout-session"
import { findNextPendingSet } from "@/utils/workouts/sessions/find-next-pending-set"

export const describeNextSet = () => {
  const { session, currentExerciseIndex } = useWorkoutSession.getState().state

  if (!session) {
    return "Hora de voltar ao treino."
  }

  const nextPendingSet = findNextPendingSet(session, currentExerciseIndex)

  if (!nextPendingSet) {
    return "Todas as séries foram concluídas. Hora de finalizar o treino."
  }

  return `Próxima: série ${nextPendingSet.setIndex + 1} de ${nextPendingSet.exercise.name}. Bora?`
}
