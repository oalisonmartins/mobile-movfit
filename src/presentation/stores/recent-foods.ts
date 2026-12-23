import { createPersistedStore } from "@/application/storage/create-persisted-store"
import {
  RECENT_FOODS_LIMIT,
  RECENT_FOODS_STORE_KEY,
} from "@/presentation/constants/stores/recent-foods"
import { RecentFoodsStore } from "@/presentation/types/stores/recent-foods"

export const useRecentFoods = createPersistedStore<RecentFoodsStore>()(
  set => {
    return {
      state: {
        items: [],
      },
      actions: {
        add: item => {
          return set(({ state: { items } }) => {
            const otherItems = items.filter(recent => {
              return recent.food.id !== item.food.id
            })

            return {
              state: {
                items: [item, ...otherItems].slice(0, RECENT_FOODS_LIMIT),
              },
            }
          })
        },
      },
    }
  },
  {
    name: RECENT_FOODS_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
