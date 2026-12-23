import type { UpdateWorkoutPreferenceInput } from "@/shared/contracts/inputs/workout"
import type { WorkoutRepository } from "@/shared/contracts/repositories/workout-repository"
import type { WorkoutPreference } from "@/shared/types/workout"

export class UpdateWorkoutPreferenceUseCase {
  constructor(
    private readonly workoutRepository: Pick<
      WorkoutRepository,
      "updateWorkoutPreference"
    >,
  ) {}

  execute(input: UpdateWorkoutPreferenceInput): Promise<WorkoutPreference> {
    return this.workoutRepository.updateWorkoutPreference(input)
  }
}
