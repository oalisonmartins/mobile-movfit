import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import type { WorkoutSessionSet } from "@/types/workout-session"
import { createLocalId } from "@/utils/create-local-id"

export const createSessionSet = (typeId: string = DEFAULT_SET_TYPE_ID): WorkoutSessionSet => ({
  id: createLocalId("set"),
  typeId,
  reps: null,
  weightInKg: null,
  repsInReserve: null,
  notes: null,
  completedAt: null,
})
