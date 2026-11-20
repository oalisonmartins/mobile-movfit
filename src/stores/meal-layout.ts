import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

const STORED_ENTRY_ORDERS_LIMIT = 60

interface SetEntryOrderInput {
  orderKey: string
  entryIds: string[]
}

interface MealLayoutState {
  collapsedMealIds: string[]
  entryOrders: Record<string, string[]>
  toggleMealCollapsed: (mealId: string) => void
  setEntryOrder: (input: SetEntryOrderInput) => void
}

export const getEntryOrderKey = (date: string, mealId: string) =>
  `${date}:${mealId}`

export const useMealLayoutStore = create<MealLayoutState>()(
  persist(
    set => ({
      collapsedMealIds: [],
      entryOrders: {},
      toggleMealCollapsed: mealId =>
        set(state => ({
          collapsedMealIds: state.collapsedMealIds.includes(mealId)
            ? state.collapsedMealIds.filter(
                collapsedMealId => collapsedMealId !== mealId,
              )
            : [...state.collapsedMealIds, mealId],
        })),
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
