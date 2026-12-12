import { UnitSystem } from "@/domain/enums/profile"

export type FormatHydrationAmountInput = {
  amount: number
  unitSystem: UnitSystem
  litersUnit: string
}
