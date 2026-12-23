import { addDays } from "date-fns"
import { parseApiDate } from "@/application/helpers/dates/parse-api-date"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import type { GetNutritionLoggedDaysInput } from "@/shared/contracts/inputs/nutrition"
import type { NutritionRepository } from "@/shared/contracts/repositories/nutrition-repository"

export class GetNutritionLoggedDaysUseCase {
  constructor(
    private readonly nutritionRepository: Pick<
      NutritionRepository,
      "getNutritionEntries"
    >,
  ) {}

  async execute({ from, to }: GetNutritionLoggedDaysInput): Promise<string[]> {
    const nutritionEntries = await this.nutritionRepository.getNutritionEntries(
      {
        from,
        to: toApiDate(addDays(parseApiDate(to), 1)),
      },
    )
    return [
      ...new Set(
        nutritionEntries.map(entry => {
          return toApiDate(new Date(entry.date))
        }),
      ),
    ]
  }
}
