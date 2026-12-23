import type { ErrorCode } from "@/shared/constants/api/error-codes"

export const INVALID_CREDENTIALS_ERROR_CODE =
  "INVALID_EMAIL_OR_PASSWORD" satisfies ErrorCode

export const INVALID_RESET_LINK_ERROR_CODES: readonly ErrorCode[] = [
  "INVALID_JWT",
  "REVOKED_JWT",
]
