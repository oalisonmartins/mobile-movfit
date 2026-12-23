import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type { WorkoutPlan } from "@/shared/types/workout"

export class GetActiveWorkoutPlanUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "getActiveWorkoutPlan"
    >,
  ) {}

  execute(): Promise<WorkoutPlan | null> {
    return this.workoutRepository.getActiveWorkoutPlan()
  }
}
