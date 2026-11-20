import {
  Dumbbell,
  Home,
  type LucideIcon,
  RulerDimensionLine,
  Scale,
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
  { name: "weight", label: "Peso", icon: Scale },
  { name: "body-measurements", label: "Medidas", icon: RulerDimensionLine },
]

export const MORE_ROUTES = [
  "hydration",
  "preferences",
  "subscription",
  "settings",
]

export const getSlotIndex = (name: string) => {
  return DOCK_SLOTS.findIndex(slot => slot.name === name)
}
