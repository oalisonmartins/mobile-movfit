import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { ClimateLocationStore } from "./types"

export const CLIMATE_LOCATION_STORE_KEY = "@movfit:climate-location"

export const useClimateLocation = create<ClimateLocationStore>()(
  persist(
    set => ({
      state: {
        lastSyncedAt: null,
      },
      actions: {
        setLastSyncedAt: lastSyncedAt =>
          set({
            state: {
              lastSyncedAt,
            },
          }),
      },
    }),
    {
      name: CLIMATE_LOCATION_STORE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({ state }),
    },
  ),
)
