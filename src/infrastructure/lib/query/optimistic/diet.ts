import type { Diet, DietSummary } from "@/domain/types/diet"
import { queryClient } from "../client"
import { keys } from "../keys"
import type { Snapshot } from "./types"

export const invalidate = () => {
  Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.diets.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  ])
}

const setActiveDiet = (activeDietId: string | null): Snapshot => {
  const listKey = keys.diets.list()
  const activeKey = keys.diets.active()
  const previousList = queryClient.getQueryData<DietSummary[]>(listKey)
  const previousActive = queryClient.getQueryData<Diet | null>(activeKey)
  const nextActive = activeDietId
    ? queryClient.getQueryData<Diet>(keys.diets.detail(activeDietId))
    : null

  queryClient.setQueryData<DietSummary[]>(
    listKey,
    previousList?.map(diet => ({
      ...diet,
      isActive: diet.id === activeDietId,
    })),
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

export const markActive = (dietId: string) => setActiveDiet(dietId)

export const markInactive = () => setActiveDiet(null)
