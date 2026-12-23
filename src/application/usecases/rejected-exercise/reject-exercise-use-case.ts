import type { RejectedExerciseRepository } from "@/shared/contracts/repositories/rejected-exercise-repository"
import type { RejectedExercise } from "@/shared/types/rejected-exercise"

export class RejectExerciseUseCase {
  constructor(
    private readonly rejectedExerciseRepository: Pick<
      RejectedExerciseRepository,
      "rejectExercise"
    >,
  ) {}

  execute(input: Omit<RejectedExercise, "id">): Promise<RejectedExercise> {
    return this.rejectedExerciseRepository.rejectExercise(input)
  }
}
