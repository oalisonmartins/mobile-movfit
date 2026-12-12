import type { Tokens } from "@/infrastructure/http/types/auth"

export type { Tokens }

export type Session = {
  tokens: Tokens
}

type SessionStoreState = {
  tokens: Tokens | null
}

type SessionStoreActions = {
  setTokens: (tokens: Tokens) => void
  setSession: (session: Session) => void
  clearSession: () => void
}

export interface SessionStore {
  state: SessionStoreState
  actions: SessionStoreActions
}

export interface SessionStorePersistedState {
  state: SessionStoreState
}

export interface SessionStorePersistedV1 {
  tokens?: Tokens | null
}

export interface SessionStorePersistedV0 {
  session?: {
    tokens?: Tokens
  } | null
  tokens?: Tokens | null
}
