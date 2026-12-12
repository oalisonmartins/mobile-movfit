import type { Diet } from "@/domain/types/diet"
import type {
  DietResponse,
  UpdateDietInput,
} from "@/infrastructure/http/types/diet"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseDiet } from "@/utils/diets/parse-diet"

export class UpdateDietService {
  async execute({ dietId, diet }: UpdateDietInput): Promise<Diet> {
    try {
      const { data } = await protectedApi.patch<DietResponse>(
        `/diets/me/${dietId}`,
        diet,
      )

      return parseDiet(data.diet)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
