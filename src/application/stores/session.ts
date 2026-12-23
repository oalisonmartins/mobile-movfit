import { SESSION_STORE_KEY } from "@/application/constants/stores/session"
import { createPersistedStore } from "@/application/storage/create-persisted-store"
import {
  SessionStore,
  SessionStorePersistedState,
} from "@/application/types/stores/session"

export const useSession = createPersistedStore<SessionStore>()(
  set => {
    return {
      state: {
        tokens: null,
      },
      actions: {
        setTokens: tokens => {
          return set({
            state: { tokens },
          })
        },
        clearSession: () => {
          return set({
            state: { tokens: null },
          })
        },
      },
    }
  },
  {
    name: SESSION_STORE_KEY,
    isUserData: true,
    isSecure: true,
    version: 1,
    partialize: ({ state }): SessionStorePersistedState => {
      return {
        state: {
          tokens: state.tokens,
        },
      }
    },
    migrate: (): SessionStorePersistedState => {
      return {
        state: {
          tokens: null,
        },
      }
    },
  },
)
