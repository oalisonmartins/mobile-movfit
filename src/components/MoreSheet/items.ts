import type { Href } from "expo-router"
import { Crown, LogOut, type LucideIcon, Ruler, Scale, Settings, SlidersHorizontal } from "lucide-react-native"

export type MoreItemKey = "weight" | "measures" | "preferences" | "plans" | "settings" | "logout"

export interface MoreItem {
  key: MoreItemKey
  label: string
  icon: LucideIcon
  href?: Href
}

export const MORE_ITEMS: MoreItem[] = [
  { key: "weight", label: "Peso", icon: Scale, href: "/weight" },
  { key: "measures", label: "Medidas", icon: Ruler, href: "/body-measurements" },
  { key: "preferences", label: "Preferências", icon: SlidersHorizontal, href: "/preferences" },
  { key: "plans", label: "Assinatura", icon: Crown, href: "/subscription" },
  { key: "settings", label: "Configurações", icon: Settings, href: "/settings" },
  { key: "logout", label: "Sair", icon: LogOut },
]
