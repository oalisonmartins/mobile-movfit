import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import type { Diet, DietSummary } from "@/shared/types/diet"
import type { Snapshot } from "./types"

export function invalidate() {
  Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.diets.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  ])
}

function setActiveDiet(activeDietId: string | null): Snapshot {
  const listKey = keys.diets.list()
  const activeKey = keys.diets.active()
  const previousList = queryClient.getQueryData<DietSummary[]>(listKey)
  const previousActive = queryClient.getQueryData<Diet | null>(activeKey)
  const nextActive = activeDietId
    ? queryClient.getQueryData<Diet>(keys.diets.detail(activeDietId))
    : null

  queryClient.setQueryData<DietSummary[]>(
    listKey,
    previousList?.map(diet => {
      return {
        ...diet,
        isActive: diet.id === activeDietId,
      }
    }),
  )

  if (nextActive !== undefined) {
    const activeDiet: Diet | null = nextActive && {
      ...nextActive,
      isActive: true,
    }

    queryClient.setQueryData<Diet | null>(activeKey, activeDiet)
  }

  return [
    [listKey, previousList],
    [activeKey, previousActive],
  ]
}

export function markActive(dietId: string) {
  return setActiveDiet(dietId)
}

export function markInactive() {
  return setActiveDiet(null)
}
