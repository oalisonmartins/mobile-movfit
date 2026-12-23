import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { FIRST_DAY_CHECKLIST_STORE_KEY } from "@/presentation/constants/stores/first-day-checklist"
import type { FirstDayChecklistStore } from "@/presentation/types/stores/first-day-checklist"

export const useFirstDayChecklist =
  createPersistedStore<FirstDayChecklistStore>()(
    set => {
      return {
        state: {
          completedItemsByUser: {},
          eligibilityByUser: {},
        },
        actions: {
          complete: (userId, item) => {
            return set(({ state }) => {
              const completedItems = state.completedItemsByUser[userId] ?? []

              if (completedItems.includes(item)) {
                return { state }
              }

              return {
                state: {
                  ...state,
                  completedItemsByUser: {
                    ...state.completedItemsByUser,
                    [userId]: [...completedItems, item],
                  },
                },
              }
            })
          },
          setEligibility: (userId, eligibility) => {
            return set(({ state }) => {
              if (state.eligibilityByUser[userId]) {
                return { state }
              }

              return {
                state: {
                  ...state,
                  eligibilityByUser: {
                    ...state.eligibilityByUser,
                    [userId]: eligibility,
                  },
                },
              }
            })
          },
        },
      }
    },
    {
      name: FIRST_DAY_CHECKLIST_STORE_KEY,
      version: 1,
      isUserData: true,
      partialize: ({ state }) => {
        return {
          state: {
            completedItemsByUser: state.completedItemsByUser,
            eligibilityByUser: state.eligibilityByUser,
          },
        }
      },
    },
  )
