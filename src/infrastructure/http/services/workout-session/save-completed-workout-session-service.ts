import type { WorkoutSession } from "@/domain/types/workout-session"
import { useWorkoutHistory } from "@/presentation/stores/workout-history"
import { SyncPendingWorkoutSessionsService } from "./sync-pending-workout-sessions-service"

export class SaveCompletedWorkoutSessionService {
  async execute(session: WorkoutSession): Promise<void> {
    useWorkoutHistory.getState().actions.add(session)

    const syncPendingWorkoutSessionsService =
      new SyncPendingWorkoutSessionsService()

    try {
      await syncPendingWorkoutSessionsService.execute()
    } catch {
      return
    }
  }
}
