import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { WorkoutGuideStore } from "./types"

export const WORKOUT_GUIDE_STORE_KEY = "@movfit:workout-guide" as const

export const useWorkoutGuide = create<WorkoutGuideStore>()(
  persist(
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
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({
        state: {
          hasSeenGuide: state.hasSeenGuide,
        },
      }),
    },
  ),
)
