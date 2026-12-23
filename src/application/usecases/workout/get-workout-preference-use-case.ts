import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type { WorkoutPreference } from "@/shared/types/workout"

export class GetWorkoutPreferenceUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "getWorkoutPreference"
    >,
  ) {}

  execute(): Promise<WorkoutPreference> {
    return this.workoutRepository.getWorkoutPreference()
  }
}
