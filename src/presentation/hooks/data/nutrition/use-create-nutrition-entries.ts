import { useMutation } from "@tanstack/react-query"
import { PartialNutritionEntriesError } from "@/infrastructure/http/errors/partial-nutrition-entries-error"
import { CreateNutritionEntriesService } from "@/infrastructure/http/services/nutrition/create-nutrition-entries-service"
import type { CreateNutritionEntryInput } from "@/infrastructure/http/types/nutrition"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { LOG_ENTRIES_COPY } from "@/presentation/copies/nutrition/log-entries"
import { useSession } from "@/presentation/stores/session"

const createdCountByBatch = new Map<string, number>()

useSession.subscribe(({ state }) => {
  if (!state.tokens) createdCountByBatch.clear()
})

const toBatchKey = (inputs: CreateNutritionEntryInput[]) => {
  const consumedDay = inputs[0]
    ? new Date(inputs[0].consumedAt).toDateString()
    : ""
  const foods = inputs.map(input =>
    [input.foodId, input.mealId, input.dietId].join(":"),
  )

  return [consumedDay, ...foods].join("|")
}

const createPendingNutritionEntries = async (
  inputs: CreateNutritionEntryInput[],
) => {
  const batchKey = toBatchKey(inputs)
  const createdCount = createdCountByBatch.get(batchKey) ?? 0

  try {
    const createdEntries = await new CreateNutritionEntriesService().execute(
      inputs.slice(createdCount),
    )

    createdCountByBatch.delete(batchKey)

    return createdEntries
  } catch (error) {
    if (!(error instanceof PartialNutritionEntriesError)) throw error

    const totalCreatedCount = inputs.length - error.pendingInputs.length

    createdCountByBatch.set(batchKey, totalCreatedCount)

    throw new Error(
      LOG_ENTRIES_COPY.describePartialLog(totalCreatedCount, inputs.length),
    )
  }
}

export const useCreateNutritionEntries = () =>
  useMutation({
    mutationFn: (inputs: CreateNutritionEntryInput[]) =>
      createPendingNutritionEntries(inputs),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  })
