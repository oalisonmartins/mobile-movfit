import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import type { WorkoutSessionSet } from "@/types/workout-session"
import { createLocalId } from "@/utils/create-local-id"

interface CreateSessionSetParams {
  typeId?: string
  isPlanned?: boolean
}

export const createSessionSet = ({
  typeId = DEFAULT_SET_TYPE_ID,
  isPlanned = false,
}: CreateSessionSetParams = {}): WorkoutSessionSet => ({
  id: createLocalId("set"),
  typeId,
  isPlanned,
  reps: null,
  weightInKg: null,
  repsInReserve: null,
  notes: null,
  completedAt: null,
})
