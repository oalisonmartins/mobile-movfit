import axios, { isAxiosError } from "axios"
import { API_TIMEOUT_IN_MS } from "@/infrastructure/constants/api/api-timeout-in-ms"
import type { Tokens } from "@/shared/contracts/inputs/auth"
import { ApiError } from "@/shared/errors/api-error"
import { publicApi } from "./public-api"

interface TokenStore {
  getTokens(): Tokens | null
  setTokens(tokens: Tokens): void
  clearSession(): void
}

export function createProtectedApi(session: TokenStore) {
  const protectedApi = axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_URL,
    timeout: API_TIMEOUT_IN_MS,
    withCredentials: true,
    headers: {
      Accept: "application/json",
    },
  })

  protectedApi.interceptors.request.use(reqConfig => {
    const accessToken = session.getTokens()?.accessToken

    if (!accessToken) {
      throw new ApiError(
        "Usuário não autenticado",
        401,
        "UNAUTHENTICATED",
        "UNAUTHORIZED",
      )
    }

    reqConfig.headers.Authorization = `Bearer ${accessToken}`
    return reqConfig
  })

  let refreshPromise: Promise<Tokens> | null = null

  protectedApi.interceptors.response.use(
    res => {
      return res
    },
    async error => {
      const original = error.config

      if (error.response?.status === 401 && !original._retry) {
        original._retry = true

        const refreshToken = session.getTokens()?.refreshToken

        if (!refreshToken) {
          session.clearSession()
          return Promise.reject(error)
        }

        try {
          refreshPromise ??= publicApi
            .post<Tokens>("/auth/refresh", { refreshToken })
            .then(response => {
              return response.data
            })
            .finally(() => {
              refreshPromise = null
            })

          const tokens = await refreshPromise

          // A logout (or another sign-in) during the refresh must not get these tokens back.
          if (session.getTokens()?.refreshToken === refreshToken) {
            session.setTokens(tokens)
          }

          original.headers.Authorization = `Bearer ${tokens.accessToken}`
          return protectedApi(original)
        } catch (refreshError) {
          // Only a rejected refresh token ends the session; offline or server errors keep it.
          if (
            isAxiosError(refreshError) &&
            refreshError.response?.status === 401
          ) {
            session.clearSession()
          }

          return Promise.reject(refreshError)
        }
      }

      return Promise.reject(error)
    },
  )

  return protectedApi
}
