import type { Tokens } from "@/shared/contracts/inputs/auth"

interface SessionStoreState {
  tokens: Tokens | null
}

interface SessionStoreActions {
  setTokens: (tokens: Tokens) => void
  clearSession: () => void
}

export interface SessionStore {
  state: SessionStoreState
  actions: SessionStoreActions
}

export interface SessionStorePersistedState {
  state: SessionStoreState
}
