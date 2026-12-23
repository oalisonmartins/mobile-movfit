import type { GetWorkoutPlanStreakInput } from "@/shared/contracts/inputs/workout"
import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type { WorkoutPlanStreak } from "@/shared/types/workout"

export class GetWorkoutPlanStreakUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "getWorkoutPlanStreak"
    >,
  ) {}

  execute(input: GetWorkoutPlanStreakInput): Promise<WorkoutPlanStreak> {
    return this.workoutRepository.getWorkoutPlanStreak(input)
  }
}
