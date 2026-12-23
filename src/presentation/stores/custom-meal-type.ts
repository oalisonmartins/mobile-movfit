import { uuid } from "expo"
import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { CUSTOM_MEAL_TYPE_STORE_KEY } from "@/presentation/constants/stores/custom-meal-type"
import { CustomMealTypeStore } from "@/presentation/types/stores/custom-meal-type"

export const useCustomMealType = createPersistedStore<CustomMealTypeStore>()(
  set => {
    return {
      state: {
        items: [],
      },
      actions: {
        create: ({ name, defaultTime }) => {
          const customMealType = {
            id: uuid.v4(),
            name,
            defaultTime,
          }

          set(({ state: { items } }) => {
            return {
              state: {
                items: [...items, customMealType],
              },
            }
          })

          return customMealType
        },
        delete: id => {
          return set(({ state: { items } }) => {
            return {
              state: {
                items: items.filter(item => {
                  return item.id !== id
                }),
              },
            }
          })
        },
      },
    }
  },
  {
    name: CUSTOM_MEAL_TYPE_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
