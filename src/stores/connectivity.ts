import { create } from "zustand"

interface ConnectivityState {
  isOffline: boolean
  lastOnlineAt: Date
  setIsOnline: (isOnline: boolean) => void
}

export const useConnectivityStore = create<ConnectivityState>()(set => ({
  isOffline: false,
  lastOnlineAt: new Date(),
  setIsOnline: isOnline =>
    set(state =>
      isOnline
        ? { isOffline: false, lastOnlineAt: new Date() }
        : { isOffline: true, lastOnlineAt: state.lastOnlineAt },
    ),
}))
