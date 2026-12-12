import type { LucideIcon } from "lucide-react-native"
import type { ToneName } from "@/constants/theme"

export interface HydrationGoalBreakdown {
  base: number
  training: number
  pregnancyOrLactation: number
  climate: number | null
  maxApparentTemperatureInCelsius: number | null
}

export type GoalBreakdownItem = {
  key: string
  icon: LucideIcon
  tone: ToneName
  label: string
  description: string
  value: string
}
