import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

export type Tokens = {
  accessToken: string
  refreshToken: string
}

export type Session = {
  tokens: Tokens
}

type State = {
  tokens: Tokens | null
}

type Actions = {
  setTokens: (tokens: Tokens) => void
  setSession: (session: Session) => void
  clearSession: () => void
}

type PersistedState = {
  tokens: Tokens | null
}

type PersistedV0 = {
  session?: { tokens?: Tokens } | null
  tokens?: Tokens | null
}

export const useSession = create<State & Actions>()(
  persist(
    set => ({
      user: null,
      tokens: null,
      setTokens: (tokens: Tokens) => set({ tokens }),
      setSession: (session: Session) =>
        set({
          tokens: session.tokens,
        }),
      clearSession: () =>
        set({
          tokens: null,
        }),
    }),
    {
      name: "@movfit:session",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state): PersistedState => ({ tokens: state.tokens }),
      version: 1,
      migrate: (persisted: unknown, version: number): PersistedState => {
        if (version === 0) {
          const old = persisted as PersistedV0

          return { tokens: old?.tokens ?? old?.session?.tokens ?? null }
        }

        return persisted as PersistedState
      },
    },
  ),
)
