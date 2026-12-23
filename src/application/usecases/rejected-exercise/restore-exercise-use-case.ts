import type { RejectedExerciseRepository } from "@/shared/contracts/repositories/rejected-exercise-repository"

export class RestoreExerciseUseCase {
  constructor(
    private readonly rejectedExerciseRepository: Pick<
      RejectedExerciseRepository,
      "restoreExercise"
    >,
  ) {}

  execute(exerciseId: string): Promise<string> {
    return this.rejectedExerciseRepository.restoreExercise(exerciseId)
  }
}
