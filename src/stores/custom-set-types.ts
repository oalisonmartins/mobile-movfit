import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { CustomSetType } from "@/types/set-type"

interface CustomSetTypesState {
  items: CustomSetType[]
  add: (label: string) => CustomSetType
  remove: (id: string) => void
}

export const useCustomSetTypes = create<CustomSetTypesState>()(
  persist(
    set => ({
      items: [],
      add: label => {
        const item = { id: `custom-${Date.now().toString(36)}`, label }

        set(state => ({ items: [...state.items, item] }))

        return item
      },
      remove: id => set(state => ({ items: state.items.filter(item => item.id !== id) })),
    }),
    { name: "movfit:custom-set-types", storage: createJSONStorage(() => AsyncStorage) },
  ),
)
