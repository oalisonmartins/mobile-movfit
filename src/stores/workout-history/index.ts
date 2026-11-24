import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { WORKOUT_HISTORY_LIMIT } from "@/constants/workout/history/store"
import { sortWorkoutSessionsByMostRecent } from "@/utils/workouts/history/sort-by-most-recent"
import { WorkoutHistoryStore } from "./types"

export const WORKOUT_HISTORY_STORE_KEY = "@movfit:workout-sessions" as const

export const useWorkoutHistory = create<WorkoutHistoryStore>()(
  persist(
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
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({ state }),
    },
  ),
)
