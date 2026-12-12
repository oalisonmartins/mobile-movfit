import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { CustomMealTypeStore } from "./types"

export const CUSTOM_MEAL_TYPE_STORE_KEY = "@movfit:custom-meal-type" as const

export const useCustomMealType = createPersistedStore<CustomMealTypeStore>()(
  set => ({
    state: {
      items: [],
    },
    actions: {
      create: ({ name, defaultTime }) => {
        const customMealType = {
          id: `custom-${Date.now().toString(36)}`,
          name,
          defaultTime,
        }

        set(({ state }) => ({
          state: {
            items: [...state.items, customMealType],
          },
        }))

        return customMealType
      },
      delete: id =>
        set(({ state }) => ({
          state: {
            items: state.items.filter(item => item.id !== id),
          },
        })),
    },
  }),
  {
    name: CUSTOM_MEAL_TYPE_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => ({ state }),
  },
)
