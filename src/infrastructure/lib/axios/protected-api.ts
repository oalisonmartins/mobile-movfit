import axios, { isAxiosError } from "axios"
import { API_TIMEOUT_IN_MS } from "@/constants/api/api-timeout-in-ms"
import { ApiError } from "@/infrastructure/http/errors/api-error"
import type { Tokens } from "@/infrastructure/http/types/auth"
import { useSession } from "@/presentation/stores/session"
import { publicApi } from "./public-api"

export const protectedApi = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: API_TIMEOUT_IN_MS,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
})

protectedApi.interceptors.request.use(reqConfig => {
  const accessToken = useSession.getState().state.tokens?.accessToken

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
  res => res,
  async error => {
    const original = error.config

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true

      const refreshToken = useSession.getState().state.tokens?.refreshToken

      if (!refreshToken) {
        useSession.getState().actions.clearSession()
        return Promise.reject(error)
      }

      try {
        refreshPromise ??= publicApi
          .post<Tokens>("/auth/refresh", { refreshToken })
          .then(response => response.data)
          .finally(() => (refreshPromise = null))

        const tokens = await refreshPromise

        // A logout (or another sign-in) during the refresh must not get these tokens back.
        if (useSession.getState().state.tokens?.refreshToken === refreshToken) {
          useSession.getState().actions.setTokens(tokens)
        }

        original.headers.Authorization = `Bearer ${tokens.accessToken}`
        return protectedApi(original)
      } catch (refreshError) {
        // Only a rejected refresh token ends the session; offline or server errors keep it.
        if (
          isAxiosError(refreshError) &&
          refreshError.response?.status === 401
        ) {
          useSession.getState().actions.clearSession()
        }

        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  },
)
