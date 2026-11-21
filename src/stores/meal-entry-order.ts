import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

const STORED_ENTRY_ORDERS_LIMIT = 60

interface SetEntryOrderInput {
  orderKey: string
  entryIds: string[]
}

interface MealEntryOrderState {
  entryOrders: Record<string, string[]>
  setEntryOrder: (input: SetEntryOrderInput) => void
}

export const getEntryOrderKey = (date: string, mealId: string) =>
  `${date}:${mealId}`

export const useMealEntryOrderStore = create<MealEntryOrderState>()(
  persist(
    set => ({
      entryOrders: {},
      setEntryOrder: ({ orderKey, entryIds }) =>
        set(state => {
          const otherOrders = Object.entries(state.entryOrders)
            .filter(([key]) => key !== orderKey)
            .slice(-(STORED_ENTRY_ORDERS_LIMIT - 1))

          return {
            entryOrders: {
              ...Object.fromEntries(otherOrders),
              [orderKey]: entryIds,
            },
          }
        }),
    }),
    {
      name: "movfit:meal-layout",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
