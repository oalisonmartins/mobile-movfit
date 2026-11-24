type SetEntryOrderInput = {
  orderKey: string
  entryIds: string[]
}

type MealEntryOrderStoreState = {
  entryOrders: Record<string, string[]>
}

type MealEntryOrderStoreActions = {
  setEntryOrder: (input: SetEntryOrderInput) => void
}

export interface MealEntryOrderStore {
  state: MealEntryOrderStoreState
  actions: MealEntryOrderStoreActions
}
