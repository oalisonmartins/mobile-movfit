import { protectedApi } from "@/application/lib/protected-api"
import { GetRejectedExercisesUseCase } from "@/application/usecases/rejected-exercise/get-rejected-exercises-use-case"
import { RejectExerciseUseCase } from "@/application/usecases/rejected-exercise/reject-exercise-use-case"
import { RestoreExerciseUseCase } from "@/application/usecases/rejected-exercise/restore-exercise-use-case"
import { HttpRejectedExerciseRepository } from "@/infrastructure/http/repositories/rejected-exercise-repository"
import type { RejectedExercise } from "@/shared/types/rejected-exercise"

export class RejectedExerciseController {
  constructor(
    private readonly getRejectedExercisesUseCase: Pick<
      GetRejectedExercisesUseCase,
      "execute"
    >,
    private readonly rejectExerciseUseCase: Pick<
      RejectExerciseUseCase,
      "execute"
    >,
    private readonly restoreExerciseUseCase: Pick<
      RestoreExerciseUseCase,
      "execute"
    >,
  ) {}

  getRejectedExercises(): Promise<RejectedExercise[]> {
    return this.getRejectedExercisesUseCase.execute()
  }

  rejectExercise(
    input: Omit<RejectedExercise, "id">,
  ): Promise<RejectedExercise> {
    return this.rejectExerciseUseCase.execute(input)
  }

  restoreExercise(exerciseId: string): Promise<string> {
    return this.restoreExerciseUseCase.execute(exerciseId)
  }
}

const rejectedExerciseRepository = new HttpRejectedExerciseRepository(
  protectedApi,
)
export const rejectedExerciseController = new RejectedExerciseController(
  new GetRejectedExercisesUseCase(rejectedExerciseRepository),
  new RejectExerciseUseCase(rejectedExerciseRepository),
  new RestoreExerciseUseCase(rejectedExerciseRepository),
)
