import { createContext, useContext } from "react"
import type { TextStyle } from "react-native"
import type { MuscleRadarPalette } from "@/domain/types/muscle-radar"
import { ShareCardVariant } from "@/domain/types/workout-share"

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

export const useShareCard = () => {
  const context = useContext(ShareCardContext)

  if (!context) {
    throw new Error("useShareCard must be used within WorkoutShareCard.Root")
  }

  return context
}
