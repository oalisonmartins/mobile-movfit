import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type { WorkoutPlan } from "@/shared/types/workout"
import type { WorkoutPlanInput } from "@/shared/types/workout-plan-input"

export class CreateWorkoutPlanUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "createWorkoutPlan"
    >,
  ) {}

  execute(input: WorkoutPlanInput): Promise<WorkoutPlan> {
    return this.workoutRepository.createWorkoutPlan(input)
  }
}
