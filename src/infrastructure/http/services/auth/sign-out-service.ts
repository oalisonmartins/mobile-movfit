import { SyncPendingWorkoutSessionsService } from "@/infrastructure/http/services/workout-session/sync-pending-workout-sessions-service"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { localUserDataService } from "@/infrastructure/storage/local-user-data-service"
import { useSession } from "@/presentation/stores/session"

export class SignOutService {
  async execute(): Promise<void> {
    const { tokens } = useSession.getState().state

    try {
      if (tokens) {
        await new SyncPendingWorkoutSessionsService().execute()
        await protectedApi.post("/auth/signout", tokens)
      }
    } catch {
    } finally {
      await localUserDataService.clear()
    }
  }
}
