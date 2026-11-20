import { useWorkoutSessionStore } from "@/stores/workout"
import { findNextPendingSet } from "@/utils/workouts/sessions/find-next-pending-set"

export const describeNextSet = () => {
  const { session, currentExerciseIndex } = useWorkoutSessionStore.getState()

  if (!session) return "Hora de voltar ao treino."

  const nextPendingSet = findNextPendingSet(session, currentExerciseIndex)

  if (!nextPendingSet)
    return "Todas as séries foram concluídas. Hora de finalizar o treino."

  return `Próxima: série ${nextPendingSet.setIndex + 1} de ${nextPendingSet.exercise.name}. Bora?`
}
