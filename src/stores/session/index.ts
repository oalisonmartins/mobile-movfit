import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import {
  Session,
  SessionStore,
  SessionStorePersistedState,
  SessionStorePersistedV0,
  SessionStorePersistedV1,
  Tokens,
} from "./types"

export const SESSION_STORE_KEY = "@movfit:session" as const

export const useSession = create<SessionStore>()(
  persist(
    set => ({
      state: {
        tokens: null,
      },
      actions: {
        setTokens: (tokens: Tokens) =>
          set({
            state: {
              tokens,
            },
          }),
        setSession: (session: Session) =>
          set({
            state: {
              tokens: session.tokens,
            },
          }),
        clearSession: () =>
          set({
            state: {
              tokens: null,
            },
          }),
      },
    }),
    {
      name: SESSION_STORE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }): SessionStorePersistedState => ({
        state: {
          tokens: state.tokens,
        },
      }),
      version: 2,
      migrate: (
        persisted: unknown,
        version: number,
      ): SessionStorePersistedState => {
        if (version === 0) {
          const old = persisted as SessionStorePersistedV0

          return {
            state: {
              tokens: old?.tokens ?? old?.session?.tokens ?? null,
            },
          }
        }

        if (version === 1) {
          const old = persisted as SessionStorePersistedV1

          return {
            state: {
              tokens: old?.tokens ?? null,
            },
          }
        }

        return persisted as SessionStorePersistedState
      },
    },
  ),
)
