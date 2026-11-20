import type { UnitSystem } from "@/enums/profile"
import { HydrationEntry } from "./hydration-entry"

export interface HydrationLog {
  id: string
  userId: string
  date: string
  unitSystem: UnitSystem
  targetConsumption: number
  totalConsumed: number
}

export interface HydrationLogWithEntries extends HydrationLog {
  hydrationEntries: HydrationEntry[]
}
