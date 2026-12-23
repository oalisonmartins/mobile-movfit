import { isAxiosError } from "axios"
import type { ApiErrorResponse } from "@/infrastructure/http/types/api-error"
import { ApiError } from "@/shared/errors/api-error"
import { isErrorCode } from "./is-error-code"
import { isTimeoutError } from "./is-timeout-error"

export function toApiError(err: unknown) {
  if (isAxiosError<ApiErrorResponse>(err)) {
    if (!err.response) {
      if (isTimeoutError(err)) {
        return new ApiError(
          "O servidor demorou demais para responder. Tente novamente em instantes.",
          504,
          "TIMEOUT",
          "INTERNAL_SERVER_ERROR",
        )
      }

      return new ApiError(
        "Erro ao conectar com o servidor. Verifique sua conexão e tente novamente.",
        500,
        "NETWORK_ERROR",
        "INTERNAL_SERVER_ERROR",
      )
    }

    const { message, status, code, error } = err.response.data

    // biome-ignore format: ternário legível
    const errorCode = isErrorCode(code)
      ? code
      : "UNKNOWN_SERVER_ERROR"

    return new ApiError(message, status, errorCode, error)
  }

  return err
}
