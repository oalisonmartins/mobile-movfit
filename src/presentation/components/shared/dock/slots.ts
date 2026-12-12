import type { AreaName } from "@/constants/theme"
import type { IconName } from "@/presentation/components/shared/icon"

export interface DockSlot {
  name: string
  label: string
  icon: IconName
  area: AreaName
}

export const DOCK_SLOTS: DockSlot[] = [
  { name: "index", label: "Hoje", icon: "home", area: "today" },
  { name: "diet/index", label: "Dieta", icon: "utensils", area: "diet" },
  { name: "workout/index", label: "Treino", icon: "dumbbell", area: "workout" },
  {
    name: "progress/index",
    label: "Progresso",
    icon: "trend",
    area: "progress",
  },
]

export const getSlotIndex = (name: string) => {
  return DOCK_SLOTS.findIndex(slot => slot.name === name)
}
