type ClimateLocationStoreState = {
  lastSyncedAt: string | null
}

type ClimateLocationStoreActions = {
  setLastSyncedAt: (lastSyncedAt: string | null) => void
}

export interface ClimateLocationStore {
  state: ClimateLocationStoreState
  actions: ClimateLocationStoreActions
}
