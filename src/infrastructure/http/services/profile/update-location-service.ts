import type { ApproximateLocation } from "@/domain/types/location"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UpdateLocationService {
  async execute(location: ApproximateLocation): Promise<void> {
    try {
      await protectedApi.put<void>("/profiles/me/location", location)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
