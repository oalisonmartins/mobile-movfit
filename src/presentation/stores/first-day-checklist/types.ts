import { FirstDayItem } from "@/domain/enums/first-day-checklist"
import { FirstDayEligibility } from "@/domain/types/first-day-checklist"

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
