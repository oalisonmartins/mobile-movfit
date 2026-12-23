import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"

export class ActivateWorkoutPlanUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "activateWorkoutPlan"
    >,
  ) {}

  execute(workoutPlanId: string): Promise<void> {
    return this.workoutRepository.activateWorkoutPlan(workoutPlanId)
  }
}
