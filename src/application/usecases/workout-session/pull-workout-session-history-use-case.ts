import { useWorkoutHistory } from "@/application/stores/workout-history"
import type { WorkoutSessionRepository } from "@/shared/contracts/repositories/workout-session-repository"

export class PullWorkoutSessionHistoryUseCase {
  constructor(
    private readonly workoutSessionRepository: Pick<
      WorkoutSessionRepository,
      "getSessions"
    >,
  ) {}

  async execute(): Promise<void> {
    const sessions = await this.workoutSessionRepository.getSessions()
    useWorkoutHistory.getState().actions.merge(sessions)
  }
}
