import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { WorkoutSession } from "@/types/workout-session"

const HISTORY_LIMIT = 200

interface HistoryState {
  sessions: WorkoutSession[]
  syncedIds: string[]
  add: (session: WorkoutSession) => void
  merge: (sessions: WorkoutSession[]) => void
  markSynced: (sessionId: string) => void
}

const byMostRecent = (first: WorkoutSession, second: WorkoutSession) =>
  (second.completedAt ?? second.startedAt).localeCompare(
    first.completedAt ?? first.startedAt,
  )

export const useWorkoutHistoryStore = create<HistoryState>()(
  persist(
    set => ({
      sessions: [],
      syncedIds: [],
      add: session =>
        set(state => ({
          sessions: [session, ...state.sessions].slice(0, HISTORY_LIMIT),
        })),
      merge: sessions =>
        set(state => {
          const knownIds = new Set(state.sessions.map(session => session.id))
          const newSessions = sessions.filter(
            session => !knownIds.has(session.id),
          )

          return {
            sessions: [...state.sessions, ...newSessions]
              .sort(byMostRecent)
              .slice(0, HISTORY_LIMIT),
            syncedIds: [
              ...new Set([
                ...state.syncedIds,
                ...sessions.map(session => session.id),
              ]),
            ],
          }
        }),
      markSynced: sessionId =>
        set(state => ({
          syncedIds: state.syncedIds.includes(sessionId)
            ? state.syncedIds
            : [...state.syncedIds, sessionId],
        })),
    }),
    {
      name: "movfit:workout-sessions",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
