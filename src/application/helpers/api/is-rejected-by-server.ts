import { ApiError } from "@/shared/errors/api-error"

const UNAUTHORIZED_STATUS = 401
const TOO_MANY_REQUESTS_STATUS = 429
const CLIENT_ERROR_MIN_STATUS = 400
const SERVER_ERROR_MIN_STATUS = 500

export function isRejectedByServer(error: unknown) {
  return (
    error instanceof ApiError &&
    error.status >= CLIENT_ERROR_MIN_STATUS &&
    error.status < SERVER_ERROR_MIN_STATUS &&
    error.status !== UNAUTHORIZED_STATUS &&
    error.status !== TOO_MANY_REQUESTS_STATUS
  )
}
