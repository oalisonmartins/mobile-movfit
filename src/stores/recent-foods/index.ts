import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { RECENT_FOODS_LIMIT } from "@/constants/foods/recent-foods"
import { RecentFoodsStore } from "./types"

export const RECENT_FOODS_STORE_KEY = "@movfit:recent-foods" as const

export const useRecentFoods = create<RecentFoodsStore>()(
  persist(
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
                ...state.items.filter(
                  recent => recent.food.id !== item.food.id,
                ),
              ].slice(0, RECENT_FOODS_LIMIT),
            },
          })),
      },
    }),
    {
      name: RECENT_FOODS_STORE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({ state }),
    },
  ),
)
