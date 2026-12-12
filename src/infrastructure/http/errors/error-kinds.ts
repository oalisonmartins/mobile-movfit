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

export type TError = (typeof ERRORS)[number]
