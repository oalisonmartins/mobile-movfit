import { INVALID_CREDENTIALS_ERROR_CODE } from "@/application/constants/auth/error-codes"
import { ApiError } from "@/shared/errors/api-error"

export function isCredentialError(error: unknown) {
  return (
    error instanceof ApiError && error.code === INVALID_CREDENTIALS_ERROR_CODE
  )
}
