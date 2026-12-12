import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { StepSyncStore } from "./types"

export const STEP_SYNC_STORE_KEY = "@movfit:step-sync" as const

export const useStepSync = createPersistedStore<StepSyncStore>()(
  set => ({
    state: {
      isEnabled: false,
      lastSyncedAt: null,
    },
    actions: {
      setEnabled: isEnabled =>
        set(({ state }) => ({
          state: {
            ...state,
            isEnabled,
          },
        })),
      setLastSyncedAt: lastSyncedAt =>
        set(({ state }) => ({
          state: {
            ...state,
            lastSyncedAt,
          },
        })),
    },
  }),
  {
    name: STEP_SYNC_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => ({ state }),
  },
)
