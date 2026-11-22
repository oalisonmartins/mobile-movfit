import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

export const FIRST_DAY_ITEMS = ["diet", "water", "workout"] as const

export type FirstDayItem = (typeof FIRST_DAY_ITEMS)[number]

export type FirstDayEligibility = "eligible" | "ineligible"

const LEGACY_BREAKFAST_ITEM = "breakfast"

const isFirstDayItem = (item: unknown): item is FirstDayItem =>
  FIRST_DAY_ITEMS.some(firstDayItem => firstDayItem === item)

const migrateCompletedItems = (items: unknown[]) =>
  items
    .map(item => (item === LEGACY_BREAKFAST_ITEM ? "diet" : item))
    .filter(isFirstDayItem)

interface FirstDayChecklistState {
  completedItemsByUser: Record<string, FirstDayItem[]>
  eligibilityByUser: Record<string, FirstDayEligibility>
  hasHydrated: boolean
  complete: (userId: string, item: FirstDayItem) => void
  setEligibility: (userId: string, eligibility: FirstDayEligibility) => void
  setHasHydrated: (hasHydrated: boolean) => void
}

export const useFirstDayChecklistStore = create<FirstDayChecklistState>()(
  persist(
    set => ({
      completedItemsByUser: {},
      eligibilityByUser: {},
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
      setEligibility: (userId, eligibility) =>
        set(state => {
          if (state.eligibilityByUser[userId]) {
            return state
          }

          return {
            eligibilityByUser: {
              ...state.eligibilityByUser,
              [userId]: eligibility,
            },
          }
        }),
      setHasHydrated: hasHydrated => set({ hasHydrated }),
    }),
    {
      name: "movfit:first-day-checklist",
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      migrate: persistedState => {
        if (
          typeof persistedState !== "object" ||
          persistedState === null ||
          !("completedItemsByUser" in persistedState) ||
          typeof persistedState.completedItemsByUser !== "object" ||
          persistedState.completedItemsByUser === null
        ) {
          return { completedItemsByUser: {} }
        }

        const completedItemsByUser = Object.fromEntries(
          Object.entries(persistedState.completedItemsByUser).map(
            ([userId, items]) => [
              userId,
              Array.isArray(items) ? migrateCompletedItems(items) : [],
            ],
          ),
        )

        return { completedItemsByUser }
      },
      partialize: state => ({
        completedItemsByUser: state.completedItemsByUser,
        eligibilityByUser: state.eligibilityByUser,
      }),
      onRehydrateStorage: () => state => state?.setHasHydrated(true),
    },
  ),
)
