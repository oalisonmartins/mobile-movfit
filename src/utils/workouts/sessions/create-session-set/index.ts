import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import type { WorkoutSessionSet } from "@/domain/types/workout-session"
import { createLocalId } from "@/utils/create-local-id"
import { CreateSessionSetInput } from "./types"

export const createSessionSet = ({
  typeId = DEFAULT_SET_TYPE_ID,
  isPlanned = false,
}: CreateSessionSetInput = {}): WorkoutSessionSet => {
  return {
    id: createLocalId("set"),
    typeId,
    isPlanned,
    reps: null,
    weightInKg: null,
    repsInReserve: null,
    notes: null,
    completedAt: null,
  }
}
