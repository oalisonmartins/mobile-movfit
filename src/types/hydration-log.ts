import { HydrationEntry } from "./hydration-entry"

export interface HydrationLog {
  id: string
  userId: string
  date: string
  targetConsumptionInMl: number
  totalConsumedInMl: number
}

export interface HydrationLogWithEntries extends HydrationLog {
  hydrationEntries: HydrationEntry[]
}
