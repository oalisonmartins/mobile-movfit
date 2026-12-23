import { AxiosError } from "axios"
import { TIMEOUT_CODES } from "@/infrastructure/constants/api/timeout-codes"

export function isTimeoutError(error: AxiosError) {
  return TIMEOUT_CODES.includes(error.code ?? "")
}
