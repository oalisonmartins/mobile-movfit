import { AxiosError } from "axios"
import { TIMEOUT_CODES } from "@/constants/api/timeout-codes"

export const isTimeoutError = (error: AxiosError) => {
  return TIMEOUT_CODES.includes(error.code ?? "")
}
