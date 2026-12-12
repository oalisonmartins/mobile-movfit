type StepSyncStoreState = {
  isEnabled: boolean
  lastSyncedAt: string | null
}

type StepSyncStoreActions = {
  setEnabled: (isEnabled: boolean) => void
  setLastSyncedAt: (lastSyncedAt: string | null) => void
}

export interface StepSyncStore {
  state: StepSyncStoreState
  actions: StepSyncStoreActions
}
