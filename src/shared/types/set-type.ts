import type { SetType } from "@/shared/enums/workout"

export interface WorkoutSetType {
  id: string
  key: SetType | null
  name: string
  isWorkingSet: boolean
  isCustom: boolean
}

export type SetTypeCategory = "preparation" | "working" | "technique"

export interface SetTypeOption {
  id: string
  label: string
  description: string
  shortLabel: string
  category: SetTypeCategory
  isCustom: boolean
}
