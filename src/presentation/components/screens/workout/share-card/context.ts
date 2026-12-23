import { createContext } from "react"
import type { TextStyle } from "react-native"
import { ShareCardVariant } from "@/presentation/types/workout-share"
import type { MuscleRadarPalette } from "@/shared/types/muscle-radar"

interface ShareCardContextValue {
  variant: ShareCardVariant
  radarPalette: MuscleRadarPalette
  tokens: {
    title: string
    text: string
    muted: string
    accent: string
    divider: string
  }
  textStyle: TextStyle | undefined
}

export const ShareCardContext = createContext<ShareCardContextValue | null>(
  null,
)
