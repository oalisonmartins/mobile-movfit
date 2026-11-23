import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

interface StepSyncState {
  isEnabled: boolean
  lastSyncedAt: string | null
  setEnabled: (isEnabled: boolean) => void
  setLastSyncedAt: (lastSyncedAt: string | null) => void
}

export const useStepSyncStore = create<StepSyncState>()(
  persist(
    set => ({
      isEnabled: false,
      lastSyncedAt: null,
      setEnabled: isEnabled => set({ isEnabled }),
      setLastSyncedAt: lastSyncedAt => set({ lastSyncedAt }),
    }),
    {
      name: "movfit:step-sync",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
