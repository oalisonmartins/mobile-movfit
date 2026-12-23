import { addDays } from "date-fns"
import { parseApiDate } from "@/application/helpers/dates/parse-api-date"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import type { NutritionEntry } from "@/shared/contracts/nutrition"
import type { NutritionRepository } from "@/shared/contracts/repositories/nutrition-repository"

export class GetNutritionEntriesOfDayUseCase {
  constructor(
    private readonly nutritionRepository: Pick<
      NutritionRepository,
      "getNutritionEntries"
    >,
  ) {}

  async execute(day: string): Promise<NutritionEntry[]> {
    const nutritionEntries = await this.nutritionRepository.getNutritionEntries(
      {
        from: day,
        to: toApiDate(addDays(parseApiDate(day), 1)),
      },
    )
    return nutritionEntries.filter(entry => {
      return toApiDate(new Date(entry.date)) === day
    })
  }
}
