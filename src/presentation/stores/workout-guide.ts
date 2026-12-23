import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { WORKOUT_GUIDE_STORE_KEY } from "@/presentation/constants/stores/workout-guide"
import { WorkoutGuideStore } from "@/presentation/types/stores/workout-guide"

export const useWorkoutGuide = createPersistedStore<WorkoutGuideStore>()(
  set => {
    return {
      state: {
        hasSeenGuide: false,
      },
      actions: {
        markGuideAsSeen: () => {
          return set(({ state }) => {
            return {
              state: {
                ...state,
                hasSeenGuide: true,
              },
            }
          })
        },
      },
    }
  },
  {
    name: WORKOUT_GUIDE_STORE_KEY,
    isUserData: false,
    partialize: ({ state }) => {
      return {
        state: {
          hasSeenGuide: state.hasSeenGuide,
        },
      }
    },
  },
)
