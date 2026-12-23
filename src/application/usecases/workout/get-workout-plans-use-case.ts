import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type { WorkoutPlan } from "@/shared/types/workout"

export class GetWorkoutPlansUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "getWorkoutPlans"
    >,
  ) {}

  execute(): Promise<WorkoutPlan[]> {
    return this.workoutRepository.getWorkoutPlans()
  }
}
