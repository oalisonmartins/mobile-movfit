import { Food } from "@/shared/contracts/diet"

export interface RecentFood {
  food: Food
  grams: number
}

type RecentFoodsStoreState = {
  items: RecentFood[]
}

type RecentFoodsStoreActions = {
  add: (item: RecentFood) => void
}

export interface RecentFoodsStore {
  state: RecentFoodsStoreState
  actions: RecentFoodsStoreActions
}
