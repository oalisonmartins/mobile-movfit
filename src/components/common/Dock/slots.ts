import type { IconName } from "@/components/common/Icon"
import type { AreaName } from "@/constants/theme"

export interface DockSlot {
  name: string
  label: string
  icon: IconName
  area: AreaName
}

export const DOCK_SLOTS: DockSlot[] = [
  { name: "index", label: "Hoje", icon: "home", area: "today" },
  { name: "diet", label: "Dieta", icon: "utensils", area: "diet" },
  { name: "workout", label: "Treino", icon: "dumbbell", area: "workout" },
  { name: "progress", label: "Progresso", icon: "trend", area: "progress" },
]

export const getSlotIndex = (name: string) => {
  return DOCK_SLOTS.findIndex(slot => slot.name === name)
}
