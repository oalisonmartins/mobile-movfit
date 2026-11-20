import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { CustomMealType } from "@/types/meal-type"

interface AddCustomMealTypeInput {
  name: string
  defaultTime: string
}

interface CustomMealTypesState {
  items: CustomMealType[]
  add: (input: AddCustomMealTypeInput) => CustomMealType
  remove: (id: string) => void
}

export const useCustomMealTypes = create<CustomMealTypesState>()(
  persist(
    set => ({
      items: [],
      add: ({ name, defaultTime }) => {
        const item = {
          id: `custom-${Date.now().toString(36)}`,
          name,
          defaultTime,
        }

        set(state => ({ items: [...state.items, item] }))

        return item
      },
      remove: id =>
        set(state => ({ items: state.items.filter(item => item.id !== id) })),
    }),
    {
      name: "movfit:custom-meal-types",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
