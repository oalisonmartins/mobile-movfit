import { TError } from "@/enums/errors"

export interface ApiErrorResponse {
  error: TError
  status: number
  code: string
  message: string
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string,
    public error: TError,
  ) {
    super(message)
  }
}
