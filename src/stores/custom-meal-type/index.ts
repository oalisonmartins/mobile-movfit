import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { CustomMealTypeStore } from "./types"

export const CUSTOM_MEAL_TYPE_STORE_KEY = "@movfit:custom-meal-type" as const

export const useCustomMealType = create<CustomMealTypeStore>()(
  persist(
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
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({ state }),
    },
  ),
)
