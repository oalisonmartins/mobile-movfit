import { WeekDay } from "@/shared/enums/week-day"

export type WeightReminderSettings = {
  isEnabled: boolean
  weekDay: WeekDay
  startsOn: string | null
}

type WeightReminderStoreState = {
  settings: WeightReminderSettings
}

type WeightReminderStoreActions = {
  setSettings: (settings: WeightReminderSettings) => void
}

export interface WeightReminderStore {
  state: WeightReminderStoreState
  actions: WeightReminderStoreActions
}
