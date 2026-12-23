import type { RejectedExercise } from "@/shared/types/rejected-exercise"

export interface RejectedExerciseRepository {
  getRejectedExercises(): Promise<RejectedExercise[]>
  rejectExercise(input: Omit<RejectedExercise, "id">): Promise<RejectedExercise>
  restoreExercise(exerciseId: string): Promise<string>
}
