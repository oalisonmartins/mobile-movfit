import { useWorkoutHistory } from "@/application/stores/workout-history"
import { SyncPendingWorkoutSessionsUseCase } from "@/application/usecases/workout-session/sync-pending-workout-sessions-use-case"
import type { WorkoutSession } from "@/shared/contracts/workout"

export class SaveCompletedWorkoutSessionUseCase {
  constructor(
    private readonly syncPendingWorkoutSessionsUseCase: Pick<
      SyncPendingWorkoutSessionsUseCase,
      "execute"
    >,
  ) {}

  async execute(session: WorkoutSession): Promise<void> {
    useWorkoutHistory.getState().actions.add(session)

    try {
      await this.syncPendingWorkoutSessionsUseCase.execute()
    } catch {
      return
    }
  }
}
