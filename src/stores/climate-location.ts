import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

interface ClimateLocationState {
  lastSyncedAt: string | null
  setLastSyncedAt: (lastSyncedAt: string | null) => void
}

export const useClimateLocationStore = create<ClimateLocationState>()(
  persist(
    set => ({
      lastSyncedAt: null,
      setLastSyncedAt: lastSyncedAt => set({ lastSyncedAt }),
    }),
    {
      name: "movfit:climate-location",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
