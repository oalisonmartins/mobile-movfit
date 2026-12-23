import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type { WorkoutPlan } from "@/shared/types/workout"

export class GetWorkoutPlanUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "getWorkoutPlan"
    >,
  ) {}

  execute(workoutPlanId: string): Promise<WorkoutPlan> {
    return this.workoutRepository.getWorkoutPlan(workoutPlanId)
  }
}
