import { FirstDayItem } from "@/application/adapters/first-day-checklist"
import { FirstDayEligibility } from "@/presentation/types/first-day-checklist"

type FirstDayChecklistStoreState = {
  completedItemsByUser: Record<string, FirstDayItem[]>
  eligibilityByUser: Record<string, FirstDayEligibility>
}

type FirstDayChecklistStoreActions = {
  complete: (userId: string, item: FirstDayItem) => void
  setEligibility: (userId: string, eligibility: FirstDayEligibility) => void
}

export interface FirstDayChecklistStore {
  state: FirstDayChecklistStoreState
  actions: FirstDayChecklistStoreActions
}
