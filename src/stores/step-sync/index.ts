import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { StepSyncStore } from "./types"

export const STEP_SYNC_STORE_KEY = "@movfit:step-sync" as const

export const useStepSync = create<StepSyncStore>()(
  persist(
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
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({ state }),
    },
  ),
)
