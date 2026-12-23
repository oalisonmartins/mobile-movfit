import { MoveExerciseInput } from "@/application/types/stores/workout-session"

export function getMovedIndex(
  currentIndex: number,
  { from, to }: MoveExerciseInput,
) {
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
