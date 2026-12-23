import type { RejectedExerciseRepository } from "@/shared/contracts/repositories/rejected-exercise-repository"
import type { RejectedExercise } from "@/shared/types/rejected-exercise"

export class GetRejectedExercisesUseCase {
  constructor(
    private readonly rejectedExerciseRepository: Pick<
      RejectedExerciseRepository,
      "getRejectedExercises"
    >,
  ) {}

  execute(): Promise<RejectedExercise[]> {
    return this.rejectedExerciseRepository.getRejectedExercises()
  }
}
