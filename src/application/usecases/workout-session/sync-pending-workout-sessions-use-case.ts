import { isRejectedByServer } from "@/application/helpers/api/is-rejected-by-server"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { useWorkoutHistory } from "@/application/stores/workout-history"
import type { ProfileRepository } from "@/shared/contracts/repositories/profile-repository"
import type { UserRepository } from "@/shared/contracts/repositories/user-repository"
import type { WorkoutSessionRepository } from "@/shared/contracts/repositories/workout-session-repository"
import type { WorkoutSession } from "@/shared/contracts/workout"
import type { UnitSystem } from "@/shared/enums/profile"

let pendingSync: Promise<void> | null = null

function isPendingSession(syncedIds: string[]) {
  return ({ id, completedAt, exercises }: WorkoutSession) => {
    return (
      completedAt !== null && exercises.length > 0 && !syncedIds.includes(id)
    )
  }
}

export class SyncPendingWorkoutSessionsUseCase {
  constructor(
    private readonly workoutSessionRepository: Pick<
      WorkoutSessionRepository,
      "sendSession"
    >,
    private readonly userRepository: Pick<UserRepository, "getMe">,
    private readonly profileRepository: Pick<ProfileRepository, "getProfile">,
  ) {}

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
        await this.workoutSessionRepository.sendSession({ session, unitSystem })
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
      queryFn: () => {
        return this.userRepository.getMe()
      },
    })
    const profile = await queryClient.ensureQueryData({
      queryKey: keys.users.profile(me.id),
      queryFn: () => {
        return this.profileRepository.getProfile()
      },
    })

    return profile.unitSystem
  }
}
