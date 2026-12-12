import { create } from "zustand"
import { ConnectivityStore } from "./types"

export const useConnectivity = create<ConnectivityStore>()(set => ({
  state: {
    isOffline: false,
    lastOnlineAt: new Date(),
  },
  actions: {
    setIsOnline: isOnline =>
      set(({ state }) =>
        isOnline
          ? {
              state: {
                isOffline: false,
                lastOnlineAt: new Date(),
              },
            }
          : {
              state: {
                isOffline: true,
                lastOnlineAt: state.lastOnlineAt,
              },
            },
      ),
  },
}))
