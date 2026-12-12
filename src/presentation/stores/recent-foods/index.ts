import { RECENT_FOODS_LIMIT } from "@/constants/foods/recent-foods"
import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { RecentFoodsStore } from "./types"

export const RECENT_FOODS_STORE_KEY = "@movfit:recent-foods" as const

export const useRecentFoods = createPersistedStore<RecentFoodsStore>()(
  set => ({
    state: {
      items: [],
    },
    actions: {
      add: item =>
        set(({ state }) => ({
          state: {
            items: [
              item,
              ...state.items.filter(recent => recent.food.id !== item.food.id),
            ].slice(0, RECENT_FOODS_LIMIT),
          },
        })),
    },
  }),
  {
    name: RECENT_FOODS_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => ({ state }),
  },
)
