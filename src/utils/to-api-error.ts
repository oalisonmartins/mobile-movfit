import { type AxiosError, isAxiosError } from "axios"
import { ApiError, ApiErrorResponse } from "@/api/errors"
import { isErrorCode } from "@/utils/api/is-error-code"

const TIMEOUT_CODES = ["ECONNABORTED", "ETIMEDOUT"]

const isTimeoutError = (err: AxiosError) =>
  TIMEOUT_CODES.includes(err.code ?? "")

export const toApiError = (err: unknown) => {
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

    const { message, status, code, error } = err.response.data ?? {}

    // biome-ignore format: ternário legível
    const errorCode = isErrorCode(code)
      ? code
      : "UNKNOWN_SERVER_ERROR"

    return new ApiError(
      message ?? "Não foi possível concluir a ação. Tente novamente.",
      status ?? err.response.status,
      errorCode,
      error ?? "INTERNAL_SERVER_ERROR",
    )
  }

  return err
}
