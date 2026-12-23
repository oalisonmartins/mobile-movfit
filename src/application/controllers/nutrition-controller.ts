import { PartialNutritionEntriesError } from "@/application/errors/partial-nutrition-entries-error"
import { protectedApi } from "@/application/lib/protected-api"
import { useSession } from "@/application/stores/session"
import { CreateNutritionEntriesUseCase } from "@/application/usecases/nutrition/create-nutrition-entries-use-case"
import { CreateNutritionEntryUseCase } from "@/application/usecases/nutrition/create-nutrition-entry-use-case"
import { GetNutritionEntriesOfDayUseCase } from "@/application/usecases/nutrition/get-nutrition-entries-of-day-use-case"
import { GetNutritionLoggedDaysUseCase } from "@/application/usecases/nutrition/get-nutrition-logged-days-use-case"
import { GetNutritionProgressUseCase } from "@/application/usecases/nutrition/get-nutrition-progress-use-case"
import { HttpNutritionRepository } from "@/infrastructure/http/repositories/nutrition-repository"
import type {
  CreateNutritionEntryInput,
  GetNutritionLoggedDaysInput,
} from "@/shared/contracts/inputs/nutrition"
import type { NutritionEntry } from "@/shared/types/nutrition-entry"
import type { NutritionProgress } from "@/shared/types/nutrition-progress"

type DescribePartialLog = (createdCount: number, totalCount: number) => string

function toBatchKey(inputs: CreateNutritionEntryInput[]) {
  const consumedDay = inputs[0]
    ? new Date(inputs[0].consumedAt).toDateString()
    : ""
  const foods = inputs.map(input => {
    return [input.foodId, input.mealId, input.dietId].join(":")
  })

  return [consumedDay, ...foods].join("|")
}

export class NutritionController {
  private readonly createdCountByBatch = new Map<string, number>()

  constructor(
    private readonly createNutritionEntriesUseCase: Pick<
      CreateNutritionEntriesUseCase,
      "execute"
    >,
    private readonly createNutritionEntryUseCase: Pick<
      CreateNutritionEntryUseCase,
      "execute"
    >,
    private readonly getNutritionEntriesOfDayUseCase: Pick<
      GetNutritionEntriesOfDayUseCase,
      "execute"
    >,
    private readonly getNutritionLoggedDaysUseCase: Pick<
      GetNutritionLoggedDaysUseCase,
      "execute"
    >,
    private readonly getNutritionProgressUseCase: Pick<
      GetNutritionProgressUseCase,
      "execute"
    >,
  ) {}

  createNutritionEntries(
    inputs: CreateNutritionEntryInput[],
  ): Promise<NutritionEntry[]> {
    return this.createNutritionEntriesUseCase.execute(inputs)
  }

  createNutritionEntry(
    input: CreateNutritionEntryInput,
  ): Promise<NutritionEntry> {
    return this.createNutritionEntryUseCase.execute(input)
  }

  getNutritionEntriesOfDay(day: string): Promise<NutritionEntry[]> {
    return this.getNutritionEntriesOfDayUseCase.execute(day)
  }

  getNutritionLoggedDays(
    input: GetNutritionLoggedDaysInput,
  ): Promise<string[]> {
    return this.getNutritionLoggedDaysUseCase.execute(input)
  }

  getNutritionProgress(date: string): Promise<NutritionProgress> {
    return this.getNutritionProgressUseCase.execute(date)
  }

  async createPendingNutritionEntries(
    inputs: CreateNutritionEntryInput[],
    describePartialLog: DescribePartialLog,
  ) {
    const batchKey = toBatchKey(inputs)
    const createdCount = this.createdCountByBatch.get(batchKey) ?? 0

    try {
      const createdEntries = await this.createNutritionEntries(
        inputs.slice(createdCount),
      )

      this.createdCountByBatch.delete(batchKey)

      return createdEntries
    } catch (error) {
      if (!(error instanceof PartialNutritionEntriesError)) {
        throw error
      }

      const totalCreatedCount = inputs.length - error.pendingInputs.length

      this.createdCountByBatch.set(batchKey, totalCreatedCount)

      throw new Error(describePartialLog(totalCreatedCount, inputs.length))
    }
  }

  clearPendingBatches() {
    this.createdCountByBatch.clear()
  }
}

const nutritionRepository = new HttpNutritionRepository(protectedApi)
export const nutritionController = new NutritionController(
  new CreateNutritionEntriesUseCase(nutritionRepository),
  new CreateNutritionEntryUseCase(nutritionRepository),
  new GetNutritionEntriesOfDayUseCase(nutritionRepository),
  new GetNutritionLoggedDaysUseCase(nutritionRepository),
  new GetNutritionProgressUseCase(nutritionRepository),
)

useSession.subscribe(({ state }) => {
  if (!state.tokens) {
    nutritionController.clearPendingBatches()
  }
})
