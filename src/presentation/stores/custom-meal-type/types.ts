import { CustomMealType } from "@/domain/types/meal-type"

type CustomMealTypeStoreState = {
  items: CustomMealType[]
}

type CustomMealTypeStoreActions = {
  create: (input: Omit<CustomMealType, "id">) => CustomMealType
  delete: (id: string) => void
}

export interface CustomMealTypeStore {
  state: CustomMealTypeStoreState
  actions: CustomMealTypeStoreActions
}
