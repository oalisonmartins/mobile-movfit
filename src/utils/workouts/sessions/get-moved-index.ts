import { MoveExerciseInput } from "@/presentation/stores/workout-session/types"

export const getMovedIndex = (
  currentIndex: number,
  { from, to }: MoveExerciseInput,
) => {
  if (currentIndex === from) {
    return to
  }

  if (from < currentIndex && currentIndex <= to) {
    return currentIndex - 1
  }

  if (to <= currentIndex && currentIndex < from) {
    return currentIndex + 1
  }

  return currentIndex
}
