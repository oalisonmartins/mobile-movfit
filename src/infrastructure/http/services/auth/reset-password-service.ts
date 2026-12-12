import { ResetPasswordInput } from "@/infrastructure/http/types/auth"
import { publicApi } from "@/infrastructure/lib/axios/public-api"
import { toApiError } from "@/utils/api/to-api-error"

export class ResetPasswordService {
  async execute({ newPassword, token }: ResetPasswordInput): Promise<void> {
    try {
      await publicApi.post("/auth/reset-password", {
        newPassword,
        token,
      })
    } catch (err) {
      throw toApiError(err)
    }
  }
}
