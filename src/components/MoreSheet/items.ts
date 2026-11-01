import type { Href } from "expo-router"
import { Crown, GlassWater, type LucideIcon, Settings, SlidersHorizontal } from "lucide-react-native"

export type MoreItemKey = "hydration" | "preferences" | "plans" | "settings"

export interface MoreItem {
  key: MoreItemKey
  label: string
  icon: LucideIcon
  href: Href
}

export const MORE_ITEMS: MoreItem[] = [
  { key: "hydration", label: "Hidratação", icon: GlassWater, href: "/hydration" },
  { key: "preferences", label: "Preferências", icon: SlidersHorizontal, href: "/preferences" },
  { key: "plans", label: "Assinatura", icon: Crown, href: "/subscription" },
  { key: "settings", label: "Configurações", icon: Settings, href: "/settings" },
]
