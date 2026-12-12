import type { UnitSystem } from "@/domain/enums/profile"
import type { WorkoutSession } from "@/domain/types/workout-session"
import { isRejectedByServer } from "@/infrastructure/http/helpers/is-rejected-by-server"
import { toCreateWorkoutSessionBody } from "@/infrastructure/http/mappers/workout-session/to-create-workout-session-body"
import { GetProfileService } from "@/infrastructure/http/services/profile/get-profile-service"
import { GetMeService } from "@/infrastructure/http/services/user/get-me-service"
import type { WorkoutSessionWithUnitSystem } from "@/infrastructure/http/types/workout-session"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { useWorkoutHistory } from "@/presentation/stores/workout-history"
import { toApiError } from "@/utils/api/to-api-error"

let pendingSync: Promise<void> | null = null

const isPendingSession =
  (syncedIds: string[]) =>
  ({ id, completedAt, exercises }: WorkoutSession) =>
    completedAt !== null && exercises.length > 0 && !syncedIds.includes(id)

export class SyncPendingWorkoutSessionsService {
  async execute(): Promise<void> {
    if (!pendingSync) {
      pendingSync = this.syncPendingSessions().finally(() => {
        pendingSync = null
      })
    }

    return pendingSync
  }

  private async syncPendingSessions(): Promise<void> {
    const {
      state: { sessions, syncedIds },
      actions: { markSynced },
    } = useWorkoutHistory.getState()
    const pendingSessions = sessions.filter(isPendingSession(syncedIds))

    if (pendingSessions.length === 0) {
      return
    }

    const unitSystem = await this.getUnitSystem()

    for (const session of pendingSessions) {
      try {
        await this.sendSession({ session, unitSystem })
        markSynced(session.id)
      } catch (error) {
        if (!isRejectedByServer(error)) {
          throw error
        }

        markSynced(session.id)
      }
    }

    await queryClient.invalidateQueries({ queryKey: keys.workouts.plans() })
  }

  private async getUnitSystem(): Promise<UnitSystem> {
    const me = await queryClient.ensureQueryData({
      queryKey: keys.users.me(),
      queryFn: () => new GetMeService().execute(),
    })
    const profile = await queryClient.ensureQueryData({
      queryKey: keys.users.profile(me.id),
      queryFn: () => new GetProfileService().execute(),
    })

    return profile.unitSystem
  }

  private async sendSession(
    input: WorkoutSessionWithUnitSystem,
  ): Promise<void> {
    try {
      await protectedApi.post<void>(
        "/workouts/sessions",
        toCreateWorkoutSessionBody(input),
      )
    } catch (error) {
      throw toApiError(error)
    }
  }
}
