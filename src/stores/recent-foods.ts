import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { Food } from "@/types/diet"

const RECENT_FOODS_LIMIT = 8

export interface RecentFood {
  food: Food
  grams: number
}

interface RecentFoodsState {
  items: RecentFood[]
  add: (item: RecentFood) => void
}

export const useRecentFoodsStore = create<RecentFoodsState>()(
  persist(
    set => ({
      items: [],
      add: item =>
        set(state => ({
          items: [
            item,
            ...state.items.filter(recent => recent.food.id !== item.food.id),
          ].slice(0, RECENT_FOODS_LIMIT),
        })),
    }),
    {
      name: "movfit:recent-foods",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
