import { ERROR_CODES, type ErrorCode } from "@/shared/constants/api/error-codes"

export function isErrorCode(value: unknown): value is ErrorCode {
  return ERROR_CODES.some(errorCode => {
    return errorCode === value
  })
}
