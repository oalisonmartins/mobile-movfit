import { WORKOUT_HISTORY_LIMIT } from "@/constants/workout/history/store"
import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { sortWorkoutSessionsByMostRecent } from "@/utils/workouts/history/sort-by-most-recent"
import { WorkoutHistoryStore } from "./types"

export const WORKOUT_HISTORY_STORE_KEY = "@movfit:workout-sessions" as const

export const useWorkoutHistory = createPersistedStore<WorkoutHistoryStore>()(
  set => ({
    state: {
      sessions: [],
      syncedIds: [],
    },
    actions: {
      add: session =>
        set(({ state }) => ({
          state: {
            ...state,
            sessions: [session, ...state.sessions].slice(
              0,
              WORKOUT_HISTORY_LIMIT,
            ),
          },
        })),
      merge: sessions =>
        set(({ state }) => {
          const knownIds = new Set(state.sessions.map(session => session.id))
          const newSessions = sessions.filter(
            session => !knownIds.has(session.id),
          )

          return {
            state: {
              sessions: [...state.sessions, ...newSessions]
                .sort(sortWorkoutSessionsByMostRecent)
                .slice(0, WORKOUT_HISTORY_LIMIT),
              syncedIds: [
                ...new Set([
                  ...state.syncedIds,
                  ...sessions.map(session => session.id),
                ]),
              ],
            },
          }
        }),
      markSynced: sessionId =>
        set(({ state }) => ({
          state: {
            ...state,
            syncedIds: state.syncedIds.includes(sessionId)
              ? state.syncedIds
              : [...state.syncedIds, sessionId],
          },
        })),
    },
  }),
  {
    name: WORKOUT_HISTORY_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => ({ state }),
  },
)
