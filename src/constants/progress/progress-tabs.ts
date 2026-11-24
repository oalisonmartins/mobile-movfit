import { type LucideIcon, Ruler, Scale } from "lucide-react-native"

export const TAB_HEIGHT = 40 as const

export const ICONS: Record<"weight" | "measurements", LucideIcon> = {
  weight: Scale,
  measurements: Ruler,
}
