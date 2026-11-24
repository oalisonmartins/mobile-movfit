import { ApiError } from "@/api/errors"
import type { UnitSystem } from "@/enums/profile"
import { meOptions } from "@/hooks/queries/user/use-me"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { useWorkoutHistory } from "@/stores/workout-history"
import type { WorkoutSession } from "@/types/workout-session"
import { toApiError } from "@/utils/api/to-api-error"
import { fromKilograms } from "@/utils/units/from-kilograms"
import { toKilograms } from "@/utils/units/to-kilograms"
import { profileService } from "./profile-service"

const UNAUTHORIZED_STATUS = 401
const TOO_MANY_REQUESTS_STATUS = 429
const CLIENT_ERROR_MIN_STATUS = 400
const SERVER_ERROR_MIN_STATUS = 500

interface RemoteWorkoutSessionSet {
  id: string
  typeId: string
  isPlanned: boolean
  reps: number | null
  weight: number | null
  repsInReserve: number | null
  notes: string | null
  completedAt: string | null
}

interface RemoteWorkoutSession {
  id: string
  clientId: string | null
  workoutPlanId: string
  workoutDayId: string
  name: string
  startedAt: string
  completedAt: string
  totalRestedTimeInSeconds: number
  exercises: {
    workoutExerciseId: string
    name: string
    isBodyweight: boolean
    restTimeInSeconds: number
    sets: RemoteWorkoutSessionSet[]
  }[]
}

interface WorkoutSessionsResponse {
  unitSystem: UnitSystem
  workoutSessions: RemoteWorkoutSession[]
}

interface SendSessionInput {
  session: WorkoutSession
  unitSystem: UnitSystem
}

let pendingSync: Promise<void> | null = null

const getUnitSystem = async () => {
  const me = await queryClient.ensureQueryData(meOptions())
  const profile = await queryClient.ensureQueryData({
    queryKey: keys.users.profile(me.id),
    queryFn: profileService.getProfile,
  })

  return profile.unitSystem
}

const isRejectedByServer = (error: unknown) =>
  error instanceof ApiError &&
  error.status >= CLIENT_ERROR_MIN_STATUS &&
  error.status < SERVER_ERROR_MIN_STATUS &&
  error.status !== UNAUTHORIZED_STATUS &&
  error.status !== TOO_MANY_REQUESTS_STATUS

const sendSession = async ({ session, unitSystem }: SendSessionInput) => {
  try {
    await protectedApi.post("/workouts/sessions", {
      clientId: session.id,
      workoutDayId: session.workoutDayId,
      startedAt: session.startedAt,
      completedAt: session.completedAt,
      totalRestedTimeInSeconds: Math.round(session.totalRestedTimeInSeconds),
      exercises: session.exercises.map(exercise => ({
        workoutExerciseId: exercise.workoutExerciseId,
        sets: exercise.sets.map(workoutSet => ({
          typeId: workoutSet.typeId,
          isPlanned: workoutSet.isPlanned,
          reps: workoutSet.reps,
          weight:
            workoutSet.weightInKg === null
              ? null
              : fromKilograms(workoutSet.weightInKg, unitSystem),
          repsInReserve: workoutSet.repsInReserve,
          notes: workoutSet.notes,
          completedAt: workoutSet.completedAt,
        })),
      })),
    })
  } catch (error) {
    throw toApiError(error)
  }
}

const toLocalSession = (
  session: RemoteWorkoutSession,
  unitSystem: UnitSystem,
): WorkoutSession => ({
  id: session.clientId ?? session.id,
  workoutPlanId: session.workoutPlanId,
  workoutDayId: session.workoutDayId,
  name: session.name,
  startedAt: session.startedAt,
  completedAt: session.completedAt,
  totalRestedTimeInSeconds: session.totalRestedTimeInSeconds,
  exercises: session.exercises.map(exercise => ({
    workoutExerciseId: exercise.workoutExerciseId,
    name: exercise.name,
    isBodyweight: exercise.isBodyweight,
    restTimeInSeconds: exercise.restTimeInSeconds,
    sets: exercise.sets.map(workoutSet => ({
      id: workoutSet.id,
      typeId: workoutSet.typeId,
      isPlanned: workoutSet.isPlanned,
      reps: workoutSet.reps,
      weightInKg:
        workoutSet.weight === null
          ? null
          : toKilograms(workoutSet.weight, unitSystem),
      repsInReserve: workoutSet.repsInReserve,
      notes: workoutSet.notes,
      completedAt: workoutSet.completedAt,
    })),
  })),
})

const syncPendingSessions = async () => {
  const {
    state: { sessions, syncedIds },
    actions: { markSynced },
  } = useWorkoutHistory.getState()
  const pendingSessions = sessions.filter(
    session =>
      session.completedAt !== null &&
      session.exercises.length > 0 &&
      !syncedIds.includes(session.id),
  )

  if (pendingSessions.length === 0) {
    return
  }

  const unitSystem = await getUnitSystem()

  for (const session of pendingSessions) {
    try {
      await sendSession({ session, unitSystem })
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

const syncPending = async () => {
  if (!pendingSync) {
    pendingSync = syncPendingSessions().finally(() => {
      pendingSync = null
    })
  }

  return pendingSync
}

export const workoutSessionService = {
  saveCompletedSession: async (session: WorkoutSession) => {
    useWorkoutHistory.getState().actions.add(session)

    try {
      await syncPending()
    } catch {
      return
    }
  },
  syncPending,
  pullHistory: async () => {
    try {
      const {
        data: { unitSystem, workoutSessions },
      } = await protectedApi.get<WorkoutSessionsResponse>(
        "/workouts/sessions/me",
      )

      useWorkoutHistory
        .getState()
        .actions.merge(
          workoutSessions.map(session => toLocalSession(session, unitSystem)),
        )
    } catch (error) {
      throw toApiError(error)
    }
  },
}
