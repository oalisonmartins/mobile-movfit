import type { LucideIcon } from "lucide-react-native"
import type { ToneName } from "@/shared/theme"

export interface GoalBreakdownItem {
  key: string
  icon: LucideIcon
  tone: ToneName
  label: string
  description: string
  value: string
}
