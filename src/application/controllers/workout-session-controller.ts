import { protectedApi } from "@/application/lib/protected-api"
import { PullWorkoutSessionHistoryUseCase } from "@/application/usecases/workout-session/pull-workout-session-history-use-case"
import { SaveCompletedWorkoutSessionUseCase } from "@/application/usecases/workout-session/save-completed-workout-session-use-case"
import { SyncPendingWorkoutSessionsUseCase } from "@/application/usecases/workout-session/sync-pending-workout-sessions-use-case"
import { HttpProfileRepository } from "@/infrastructure/http/repositories/profile-repository"
import { HttpUserRepository } from "@/infrastructure/http/repositories/user-repository"
import { HttpWorkoutSessionRepository } from "@/infrastructure/http/repositories/workout-session-repository"
import type { WorkoutSession } from "@/shared/types/workout-session"

export class WorkoutSessionController {
  constructor(
    private readonly pullWorkoutSessionHistoryUseCase: Pick<
      PullWorkoutSessionHistoryUseCase,
      "execute"
    >,
    private readonly saveCompletedWorkoutSessionUseCase: Pick<
      SaveCompletedWorkoutSessionUseCase,
      "execute"
    >,
    private readonly syncPendingWorkoutSessionsUseCase: Pick<
      SyncPendingWorkoutSessionsUseCase,
      "execute"
    >,
  ) {}

  pullWorkoutSessionHistory(): Promise<void> {
    return this.pullWorkoutSessionHistoryUseCase.execute()
  }

  saveCompletedWorkoutSession(session: WorkoutSession): Promise<void> {
    return this.saveCompletedWorkoutSessionUseCase.execute(session)
  }

  syncPendingWorkoutSessions(): Promise<void> {
    return this.syncPendingWorkoutSessionsUseCase.execute()
  }

  async syncSessions() {
    try {
      await this.pullWorkoutSessionHistory()
      await this.syncPendingWorkoutSessions()
    } catch {
      // A later foreground or connectivity event can retry this sync.
      return
    }
  }
}

const workoutSessionRepository = new HttpWorkoutSessionRepository(protectedApi)
const userRepository = new HttpUserRepository(protectedApi)
const profileRepository = new HttpProfileRepository(protectedApi)
const syncPendingWorkoutSessionsUseCase = new SyncPendingWorkoutSessionsUseCase(
  workoutSessionRepository,
  userRepository,
  profileRepository,
)
export const workoutSessionController = new WorkoutSessionController(
  new PullWorkoutSessionHistoryUseCase(workoutSessionRepository),
  new SaveCompletedWorkoutSessionUseCase(syncPendingWorkoutSessionsUseCase),
  syncPendingWorkoutSessionsUseCase,
)
