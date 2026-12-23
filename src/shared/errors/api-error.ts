import type { ErrorCode } from "@/shared/constants/api/error-codes"
import { TError } from "@/shared/errors/error-kinds"

export class ApiError extends Error {
  constructor(
    public message: string,
    public status: number,
    public code: ErrorCode,
    public error: TError,
  ) {
    super(message)
  }
}
