import { isAxiosError } from "axios"

export const ERRORS = [
  "BAD_REQUEST",
  "UNAUTHORIZED",
  "FORBIDDEN",
  "NOT_FOUND",
  "CONFLICT",
  "UNPROCESSABLE_ENTITY",
  "INTERNAL_SERVER_ERROR",
  "UNKNOWN_ERROR",
] as const

export type ErrorTypes = (typeof ERRORS)[number]

export type ApiErrorResponse = {
  error: ErrorTypes
  status: number
  code: string
  message: string
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string,
    public error: ErrorTypes,
  ) {
    super(message)
  }
}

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
