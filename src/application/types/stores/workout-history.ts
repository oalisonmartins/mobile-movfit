import { WorkoutSession } from "@/shared/types/workout-session"

type WorkoutHistoryStoreState = {
  sessions: WorkoutSession[]
  syncedIds: string[]
}

type WorkoutHistoryStoreActions = {
  add: (session: WorkoutSession) => void
  merge: (sessions: WorkoutSession[]) => void
  markSynced: (sessionId: string) => void
}

export interface WorkoutHistoryStore {
  state: WorkoutHistoryStoreState
  actions: WorkoutHistoryStoreActions
}
