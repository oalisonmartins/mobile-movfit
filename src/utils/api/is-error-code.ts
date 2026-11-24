import { ERROR_CODES, type ErrorCode } from "@/constants/api/error-codes"

export const isErrorCode = (value: unknown): value is ErrorCode => {
  return ERROR_CODES.some(errorCode => errorCode === value)
}
