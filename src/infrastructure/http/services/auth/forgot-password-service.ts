import { ForgotPasswordInput } from "@/infrastructure/http/types/auth"
import { publicApi } from "@/infrastructure/lib/axios/public-api"
import { toApiError } from "@/utils/api/to-api-error"

export class ForgotPasswordService {
  async execute({ email }: ForgotPasswordInput): Promise<void> {
    try {
      await publicApi.post("/auth/forgot-password", {
        email,
      })
    } catch (err) {
      throw toApiError(err)
    }
  }
}
