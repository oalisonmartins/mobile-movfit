import {
  WORKOUT_HISTORY_LIMIT,
  WORKOUT_HISTORY_STORE_KEY,
} from "@/application/constants/stores/workout-history"
import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { WorkoutHistoryStore } from "@/application/types/stores/workout-history"
import { sortWorkoutSessionsByMostRecent } from "@/domain/helpers/workouts/sessions/sort-workout-session-by-most-recent"

export const useWorkoutHistory = createPersistedStore<WorkoutHistoryStore>()(
  set => {
    return {
      state: {
        sessions: [],
        syncedIds: [],
      },
      actions: {
        add: session => {
          return set(({ state }) => {
            return {
              state: {
                ...state,
                sessions: [session, ...state.sessions].slice(
                  0,
                  WORKOUT_HISTORY_LIMIT,
                ),
              },
            }
          })
        },
        merge: sessions => {
          return set(({ state }) => {
            const knownIds = new Set(
              state.sessions.map(session => {
                return session.id
              }),
            )
            const newSessions = sessions.filter(session => {
              return !knownIds.has(session.id)
            })

            const mergedSessions = [...state.sessions, ...newSessions]
              .sort(sortWorkoutSessionsByMostRecent)
              .slice(0, WORKOUT_HISTORY_LIMIT)
            const mergedSyncedIds = [
              ...new Set([
                ...state.syncedIds,
                ...sessions.map(session => {
                  return session.id
                }),
              ]),
            ]

            return {
              state: {
                sessions: mergedSessions,
                syncedIds: mergedSyncedIds,
              },
            }
          })
        },
        markSynced: sessionId => {
          return set(({ state }) => {
            const sessionAlreadySynced = state.syncedIds.includes(sessionId)

            return {
              state: {
                ...state,
                syncedIds: sessionAlreadySynced
                  ? state.syncedIds
                  : [...state.syncedIds, sessionId],
              },
            }
          })
        },
      },
    }
  },
  {
    name: WORKOUT_HISTORY_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
