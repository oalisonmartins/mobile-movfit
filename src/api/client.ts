import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios"
import * as SecureStore from "expo-secure-store"

import type { ApiErrorBody, Tokens } from "./types"

export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:4949/v1"

/* ───────────── Tokens (SecureStore + cache em memória) ───────────── */

const TOKENS_KEY = "movfit.tokens"
let tokens: Tokens | null = null

export const tokenStorage = {
  async load() {
    try {
      const raw = await SecureStore.getItemAsync(TOKENS_KEY)
      tokens = raw ? (JSON.parse(raw) as Tokens) : null
    } catch {
      tokens = null
    }
    return tokens
  },
  get: () => tokens,
  async set(next: Tokens) {
    tokens = next
    await SecureStore.setItemAsync(TOKENS_KEY, JSON.stringify(next))
  },
  async clear() {
    tokens = null
    await SecureStore.deleteItemAsync(TOKENS_KEY)
  },
}

/* ───────────── Erros normalizados ───────────── */

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string,
    public fieldErrors?: Record<string, string>,
  ) {
    super(message)
  }
}

const NETWORK_MESSAGE = "Não foi possível conectar ao servidor. Verifique sua conexão."

export const toApiError = (error: unknown): ApiError => {
  if (error instanceof ApiError) return error
  if (error instanceof AxiosError) {
    const body = error.response?.data as Partial<ApiErrorBody> | undefined
    if (!error.response) return new ApiError(NETWORK_MESSAGE, 0, "NETWORK_ERROR")
    const status = error.response.status
    const message =
      status >= 500 ? "Erro inesperado no servidor. Tente novamente." : (body?.message ?? "Algo deu errado.")
    return new ApiError(message, status, body?.code ?? "UNKNOWN")
  }
  return new ApiError(error instanceof Error ? error.message : "Algo deu errado.", 0, "UNKNOWN")
}

export const errorMessage = (error: unknown) => toApiError(error).message

/* ───────────── Callbacks de sessão (registrados pelo store de sessão) ───────────── */

let onSignedOut: () => void = () => {}
let onIncompleteOnboarding: () => void = () => {}

export const setSessionHandlers = (handlers: { onSignedOut: () => void; onIncompleteOnboarding: () => void }) => {
  onSignedOut = handlers.onSignedOut
  onIncompleteOnboarding = handlers.onIncompleteOnboarding
}

/* ───────────── Axios ───────────── */

export const api = axios.create({ baseURL: API_URL, timeout: 15_000 })

api.interceptors.request.use(config => {
  if (tokens && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${tokens.accessToken}`
  }
  return config
})

// Um único refresh em andamento compartilhado entre requisições concorrentes
let refreshing: Promise<Tokens> | null = null

const refreshTokens = async () => {
  const current = tokens
  if (!current) throw new Error("Sem sessão")
  const { data } = await axios.post<Tokens>(`${API_URL}/auth/refresh`, { refreshToken: current.refreshToken })
  await tokenStorage.set(data)
  return data
}

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean }

api.interceptors.response.use(
  response => response,
  async (error: AxiosError<ApiErrorBody>) => {
    const config = error.config as RetriableConfig | undefined
    const status = error.response?.status
    const code = error.response?.data?.code

    if (status === 401 && code === "EXPIRED_JSON_WEB_TOKEN" && config && !config._retry && tokens) {
      config._retry = true
      try {
        refreshing ??= refreshTokens().finally(() => {
          refreshing = null
        })
        const next = await refreshing
        config.headers.Authorization = `Bearer ${next.accessToken}`
        return api(config)
      } catch {
        await tokenStorage.clear()
        onSignedOut()
        return Promise.reject(new ApiError("Sua sessão expirou. Entre novamente.", 401, "SESSION_EXPIRED"))
      }
    }

    if (status === 401 && tokens) {
      await tokenStorage.clear()
      onSignedOut()
    }

    if (status === 403 && code === "INCOMPLETE_ONBOARDING") {
      onIncompleteOnboarding()
    }

    return Promise.reject(toApiError(error))
  },
)
