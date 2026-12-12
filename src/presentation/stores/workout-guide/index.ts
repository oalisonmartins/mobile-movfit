import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { WorkoutGuideStore } from "./types"

export const WORKOUT_GUIDE_STORE_KEY = "@movfit:workout-guide" as const

export const useWorkoutGuide = createPersistedStore<WorkoutGuideStore>()(
  set => ({
    state: {
      hasSeenGuide: false,
    },
    actions: {
      markGuideAsSeen: () =>
        set(({ state }) => ({
          state: {
            ...state,
            hasSeenGuide: true,
          },
        })),
    },
  }),
  {
    name: WORKOUT_GUIDE_STORE_KEY,
    isUserData: false,
    partialize: ({ state }) => ({
      state: {
        hasSeenGuide: state.hasSeenGuide,
      },
    }),
  },
)
