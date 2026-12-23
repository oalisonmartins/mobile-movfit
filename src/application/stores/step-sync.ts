import { STEP_SYNC_STORE_KEY } from "@/application/constants/stores/step-sync"
import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { StepSyncStore } from "@/application/types/stores/step-sync"

export const useStepSync = createPersistedStore<StepSyncStore>()(
  set => {
    return {
      state: {
        isEnabled: false,
        lastSyncedAt: null,
      },
      actions: {
        setEnabled: isEnabled => {
          return set(({ state }) => {
            return {
              state: {
                ...state,
                isEnabled,
              },
            }
          })
        },
        setLastSyncedAt: lastSyncedAt => {
          return set(({ state }) => {
            return {
              state: {
                ...state,
                lastSyncedAt,
              },
            }
          })
        },
      },
    }
  },
  {
    name: STEP_SYNC_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
