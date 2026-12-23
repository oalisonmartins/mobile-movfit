import { createPersistedStore } from "@/application/storage/create-persisted-store"
import {
  MEAL_ENTRY_ORDER_STORE_KEY,
  STORED_MEAL_ENTRY_ORDERS_LIMIT,
} from "@/presentation/constants/stores/meal-entry-order"
import { MealEntryOrderStore } from "@/presentation/types/stores/meal-entry-order"

export const useMealEntryOrder = createPersistedStore<MealEntryOrderStore>()(
  set => {
    return {
      state: {
        entryOrders: {},
      },
      actions: {
        setEntryOrder: ({ orderKey, entryIds }) => {
          return set(({ state }) => {
            const otherOrders = Object.entries(state.entryOrders)
              .filter(([key]) => {
                return key !== orderKey
              })
              .slice(-(STORED_MEAL_ENTRY_ORDERS_LIMIT - 1))

            return {
              state: {
                entryOrders: {
                  ...Object.fromEntries(otherOrders),
                  [orderKey]: entryIds,
                },
              },
            }
          })
        },
      },
    }
  },
  {
    name: MEAL_ENTRY_ORDER_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
