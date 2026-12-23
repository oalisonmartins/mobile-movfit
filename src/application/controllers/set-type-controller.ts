import { protectedApi } from "@/application/lib/protected-api"
import { CreateWorkoutSetTypeUseCase } from "@/application/usecases/set-type/create-workout-set-type-use-case"
import { DeleteWorkoutSetTypeUseCase } from "@/application/usecases/set-type/delete-workout-set-type-use-case"
import { GetWorkoutSetTypesUseCase } from "@/application/usecases/set-type/get-workout-set-types-use-case"
import { HttpSetTypeRepository } from "@/infrastructure/http/repositories/set-type-repository"
import type { CreateWorkoutSetTypeInput } from "@/shared/contracts/inputs/set-type"
import type { WorkoutSetType } from "@/shared/types/set-type"

export class SetTypeController {
  constructor(
    private readonly createWorkoutSetTypeUseCase: Pick<
      CreateWorkoutSetTypeUseCase,
      "execute"
    >,
    private readonly deleteWorkoutSetTypeUseCase: Pick<
      DeleteWorkoutSetTypeUseCase,
      "execute"
    >,
    private readonly getWorkoutSetTypesUseCase: Pick<
      GetWorkoutSetTypesUseCase,
      "execute"
    >,
  ) {}

  createWorkoutSetType(
    input: CreateWorkoutSetTypeInput,
  ): Promise<WorkoutSetType> {
    return this.createWorkoutSetTypeUseCase.execute(input)
  }

  deleteWorkoutSetType(workoutSetTypeId: string): Promise<string> {
    return this.deleteWorkoutSetTypeUseCase.execute(workoutSetTypeId)
  }

  getWorkoutSetTypes(): Promise<WorkoutSetType[]> {
    return this.getWorkoutSetTypesUseCase.execute()
  }
}

const setTypeRepository = new HttpSetTypeRepository(protectedApi)
export const setTypeController = new SetTypeController(
  new CreateWorkoutSetTypeUseCase(setTypeRepository),
  new DeleteWorkoutSetTypeUseCase(setTypeRepository),
  new GetWorkoutSetTypesUseCase(setTypeRepository),
)
