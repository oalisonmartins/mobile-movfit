import { CLIMATE_LOCATION_STORE_KEY } from "@/application/constants/stores/climate-location"
import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { ClimateLocationStore } from "@/application/types/stores/climate-location"

export const useClimateLocation = createPersistedStore<ClimateLocationStore>()(
  set => {
    return {
      state: {
        lastSyncedAt: null,
      },
      actions: {
        setLastSyncedAt: lastSyncedAt => {
          return set({ state: { lastSyncedAt } })
        },
      },
    }
  },
  {
    name: CLIMATE_LOCATION_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
