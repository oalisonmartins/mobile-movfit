type ConnectivityStoreState = {
  isOffline: boolean
  lastOnlineAt: Date
}

type ConnectivityStoreActions = {
  setIsOnline: (isOnline: boolean) => void
}

export interface ConnectivityStore {
  state: ConnectivityStoreState
  actions: ConnectivityStoreActions
}
