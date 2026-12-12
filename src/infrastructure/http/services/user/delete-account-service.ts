import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class DeleteAccountService {
  async execute(): Promise<void> {
    try {
      await protectedApi.delete<void>("/users/me")
    } catch (error) {
      throw toApiError(error)
    }
  }
}
