import type { Tokens } from "@/infrastructure/http/types/auth"
import {
  ChangePasswordInput,
  ChangePasswordOutput,
} from "@/infrastructure/http/types/auth"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class ChangePasswordService {
  async execute({
    currentPassword,
    newPassword,
  }: ChangePasswordInput): Promise<ChangePasswordOutput> {
    try {
      const { data: tokens } = await protectedApi.patch<Tokens>(
        "/auth/change-password",
        { currentPassword, newPassword },
      )
      return tokens
    } catch (err) {
      throw toApiError(err)
    }
  }
}
