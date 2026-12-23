import { create } from "zustand"
import { ConnectivityStore } from "@/presentation/types/stores/connectivity"

export const useConnectivity = create<ConnectivityStore>()(set => {
  return {
    state: {
      isOffline: false,
      lastOnlineAt: new Date(),
    },
    actions: {
      setIsOnline: isOnline => {
        if (isOnline) {
          return set(() => {
            return {
              state: {
                isOffline: false,
                lastOnlineAt: new Date(),
              },
            }
          })
        }

        return set(({ state }) => {
          return {
            state: {
              isOffline: true,
              lastOnlineAt: state.lastOnlineAt,
            },
          }
        })
      },
    },
  }
})
