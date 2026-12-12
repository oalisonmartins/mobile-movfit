import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { FirstDayChecklistStore } from "./types"

export const FIRST_DAY_CHECKLIST_STORE_KEY =
  "@movfit:first-day-checklist" as const

export const useFirstDayChecklist =
  createPersistedStore<FirstDayChecklistStore>()(
    set => ({
      state: {
        completedItemsByUser: {},
        eligibilityByUser: {},
      },
      actions: {
        complete: (userId, item) =>
          set(({ state }) => {
            const completedItems = state.completedItemsByUser[userId] ?? []

            if (completedItems.includes(item)) {
              return {
                state,
              }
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
          }),
        setEligibility: (userId, eligibility) =>
          set(({ state }) => {
            if (state.eligibilityByUser[userId]) {
              return {
                state,
              }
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
          }),
      },
    }),
    {
      name: FIRST_DAY_CHECKLIST_STORE_KEY,
      version: 1,
      isUserData: true,
      partialize: ({ state }) => ({
        state: {
          completedItemsByUser: state.completedItemsByUser,
          eligibilityByUser: state.eligibilityByUser,
        },
      }),
    },
  )
