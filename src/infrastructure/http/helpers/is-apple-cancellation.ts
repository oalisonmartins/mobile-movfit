export const APPLE_CANCELED_ERROR_CODE = "ERR_REQUEST_CANCELED"

export function isAppleCancellation(error: unknown) {
  return (
    error instanceof Error &&
    "code" in error &&
    error.code === APPLE_CANCELED_ERROR_CODE
  )
}
