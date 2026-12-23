import { z } from "zod"
import type {
  SessionStore,
  SessionStorePersistedState,
} from "@/application/types/stores/session"

const tokensSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
})

const sessionStateSchema = z.object({ tokens: tokensSchema.nullable() })

// Version 1 has appeared with both flat and nested session data.
const legacySessionSchema = z.object({
  state: sessionStateSchema.optional(),
  tokens: tokensSchema.nullish(),
  session: sessionStateSchema.nullish(),
})

const persistedSessionSchema = z.object({ state: sessionStateSchema })

export const sessionPersistence = {
  version: 2,
  migrate: (
    persisted: unknown,
    version: number,
  ): SessionStorePersistedState => {
    if (version !== 0 && version !== 1) {
      throw new Error("Versão de sessão incompatível.")
    }

    const legacy = legacySessionSchema.parse(persisted)
    return {
      state: legacy.state ?? {
        tokens: legacy.tokens ?? legacy.session?.tokens ?? null,
      },
    }
  },
  merge: (persisted: unknown, current: SessionStore) => {
    if (persisted === undefined) {
      return current
    }

    const { state } = persistedSessionSchema.parse(persisted)
    return { ...current, state }
  },
}
