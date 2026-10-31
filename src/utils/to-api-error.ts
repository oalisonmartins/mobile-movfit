import { isAxiosError } from "axios"
import { ApiError, ApiErrorResponse } from "@/api/errors"

export const toApiError = (err: unknown) => {
  if (isAxiosError<ApiErrorResponse>(err)) {
    if (!err.response) {
      return new ApiError(
        "Erro ao conectar com o servidor. Verifique sua conexão e tente novamente.",
        500,
        "NETWORK_ERROR",
        "INTERNAL_SERVER_ERROR",
      )
    }

    const { message, status, code, error } = err.response.data

    return new ApiError(message, status, code, error)
  }

  return err
}
