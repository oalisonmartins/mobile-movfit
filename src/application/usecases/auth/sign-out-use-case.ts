import { useSession } from "@/application/stores/session"
import { SyncPendingWorkoutSessionsUseCase } from "@/application/usecases/workout-session/sync-pending-workout-sessions-use-case"
import type { AuthRepository } from "@/shared/contracts/repositories/auth-repository"

export class SignOutUseCase {
  constructor(
    private readonly authRepository: Pick<AuthRepository, "signOut">,
    private readonly syncPendingWorkoutSessionsUseCase: Pick<
      SyncPendingWorkoutSessionsUseCase,
      "execute"
    >,
    private readonly data: { clear(): Promise<void> },
  ) {}

  async execute(): Promise<void> {
    const { tokens } = useSession.getState().state

    try {
      if (tokens) {
        await this.syncPendingWorkoutSessionsUseCase.execute()
        await this.authRepository.signOut(tokens)
      }
    } catch {
      // Local logout must still complete when the network is unavailable.
      return
    } finally {
      await this.data.clear()
    }
  }
}
