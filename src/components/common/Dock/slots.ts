import {
  Dumbbell,
  Home,
  type LucideIcon,
  TrendingUp,
  Utensils,
} from "lucide-react-native"

export interface DockSlot {
  name: string
  label: string
  icon: LucideIcon
}

export const DOCK_SLOTS: DockSlot[] = [
  { name: "index", label: "Início", icon: Home },
  { name: "diet", label: "Dieta", icon: Utensils },
  { name: "workout", label: "Treino", icon: Dumbbell },
  { name: "progress", label: "Progresso", icon: TrendingUp },
]

export const MORE_ROUTES = ["preferences", "subscription", "settings"]

export const getSlotIndex = (name: string) => {
  return DOCK_SLOTS.findIndex(slot => slot.name === name)
}
