import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type { WorkoutDay } from "@/shared/types/workout"

export class GetWorkoutPlanDaysUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "getWorkoutPlanDays"
    >,
  ) {}

  execute(workoutPlanId: string): Promise<WorkoutDay[]> {
    return this.workoutRepository.getWorkoutPlanDays(workoutPlanId)
  }
}
