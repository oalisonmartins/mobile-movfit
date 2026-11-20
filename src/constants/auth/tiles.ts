import {
  Dumbbell,
  GlassWater,
  type LucideIcon,
  Salad,
  Scale,
} from "lucide-react-native"
import type { ToneName } from "../theme"

export interface AuthTile {
  key: string
  icon: LucideIcon
  tone: ToneName
  label: string
  isFeatured?: boolean
}

export interface AuthTilePlacement {
  key: AuthTile["key"]
  size: number
  top: number
  left: number
  rotation: number
}

export const AUTH_TILES: AuthTile[] = [
  {
    key: "workout",
    icon: Dumbbell,
    tone: "brand",
    label: "Treino",
    isFeatured: true,
  },
  { key: "diet", icon: Salad, tone: "success", label: "Dieta" },
  { key: "water", icon: GlassWater, tone: "info", label: "Água" },
  { key: "weight", icon: Scale, tone: "pink", label: "Peso" },
]

export const HERO_TILES_SIZE = { width: 320, height: 248 }

export const HERO_TILES: AuthTilePlacement[] = [
  { key: "workout", size: 132, top: 52, left: 16, rotation: -8 },
  { key: "diet", size: 104, top: 4, left: 164, rotation: 12 },
  { key: "water", size: 88, top: 132, left: 182, rotation: -6 },
  { key: "weight", size: 72, top: 172, left: 84, rotation: 14 },
]

export const COMPACT_TILES_SIZE = { width: 124, height: 88 }

export const COMPACT_TILES: AuthTilePlacement[] = [
  { key: "workout", size: 56, top: 20, left: 4, rotation: -8 },
  { key: "diet", size: 44, top: 0, left: 70, rotation: 12 },
  { key: "water", size: 38, top: 50, left: 78, rotation: -6 },
]
