import type { UpdateWorkoutPlanRequest } from "@/shared/contracts/inputs/workout"
import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type { WorkoutPlan } from "@/shared/types/workout"

export class UpdateWorkoutPlanUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "updateWorkoutPlan"
    >,
  ) {}

  execute(input: UpdateWorkoutPlanRequest): Promise<WorkoutPlan> {
    return this.workoutRepository.updateWorkoutPlan(input)
  }
}
