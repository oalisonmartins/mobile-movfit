import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

export const FIRST_DAY_ITEMS = ["breakfast", "water", "workout"] as const

export type FirstDayItem = (typeof FIRST_DAY_ITEMS)[number]

interface FirstDayChecklistState {
  completedItemsByUser: Record<string, FirstDayItem[]>
  hasHydrated: boolean
  complete: (userId: string, item: FirstDayItem) => void
  setHasHydrated: (hasHydrated: boolean) => void
}

export const useFirstDayChecklistStore = create<FirstDayChecklistState>()(
  persist(
    set => ({
      completedItemsByUser: {},
      hasHydrated: false,
      complete: (userId, item) =>
        set(state => {
          const completedItems = state.completedItemsByUser[userId] ?? []

          if (completedItems.includes(item)) {
            return state
          }

          return {
            completedItemsByUser: {
              ...state.completedItemsByUser,
              [userId]: [...completedItems, item],
            },
          }
        }),
      setHasHydrated: hasHydrated => set({ hasHydrated }),
    }),
    {
      name: "movfit:first-day-checklist",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        completedItemsByUser: state.completedItemsByUser,
      }),
      onRehydrateStorage: () => state => state?.setHasHydrated(true),
    },
  ),
)
