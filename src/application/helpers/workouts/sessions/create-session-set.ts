import { uuid } from "expo"
import { DEFAULT_SET_TYPE_ID } from "@/domain/constants/default-set-type"
import type { WorkoutSessionSet } from "@/shared/types/workout-session"

export interface CreateSessionSetInput {
  typeId?: string
  isPlanned?: boolean
}

export function createSessionSet({
  typeId = DEFAULT_SET_TYPE_ID,
  isPlanned = false,
}: CreateSessionSetInput): WorkoutSessionSet {
  return {
    id: uuid.v4(),
    typeId,
    isPlanned,
    reps: null,
    weightInKg: null,
    repsInReserve: null,
    notes: null,
    completedAt: null,
  }
}
