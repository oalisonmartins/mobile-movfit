import { AreaName } from "@/shared/types/components/area-glow"
import { IconName } from "@/shared/types/icon"

export interface DockSlot {
  name: string
  label: string
  icon: IconName
  area: AreaName
}

export const DOCK_SLOTS: DockSlot[] = [
  {
    name: "index",
    label: "Hoje",
    icon: "home",
    area: "today",
  },
  {
    name: "active-diet/index",
    label: "Dieta",
    icon: "utensils",
    area: "diet",
  },
  {
    name: "workout-plan/index",
    label: "Treino",
    icon: "dumbbell",
    area: "workout",
  },
  {
    name: "progress/index",
    label: "Progresso",
    icon: "trend",
    area: "progress",
  },
]

export function getSlotIndex(name: string) {
  return DOCK_SLOTS.findIndex(slot => {
    return slot.name === name
  })
}
