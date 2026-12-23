import type { TError } from "@/shared/errors/error-kinds"

export interface ApiErrorResponse {
  error: TError
  status: number
  code: string
  message: string
}
