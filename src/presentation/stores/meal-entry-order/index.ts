import { STORED_MEAL_ENTRY_ORDERS_LIMIT } from "@/constants/meal-entry-order/stored-meal-entry-orders-limit"
import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { MealEntryOrderStore } from "./types"

export const MEAL_ENTRY_ORDER_STORE_KEY = "@movfit:meal-entry-order" as const

export const useMealEntryOrder = createPersistedStore<MealEntryOrderStore>()(
  set => ({
    state: {
      entryOrders: {},
    },
    actions: {
      setEntryOrder: ({ orderKey, entryIds }) =>
        set(({ state }) => {
          const otherOrders = Object.entries(state.entryOrders)
            .filter(([key]) => key !== orderKey)
            .slice(-(STORED_MEAL_ENTRY_ORDERS_LIMIT - 1))

          return {
            state: {
              entryOrders: {
                ...Object.fromEntries(otherOrders),
                [orderKey]: entryIds,
              },
            },
          }
        }),
    },
  }),
  {
    name: MEAL_ENTRY_ORDER_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => ({ state }),
  },
)
