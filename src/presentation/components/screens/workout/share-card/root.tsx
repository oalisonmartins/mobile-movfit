import type { ReactNode } from "react"
import { View, type ViewStyle } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import {
  PADDING_BOTTOM,
  SHARE_CARD_WIDTH,
  TEXT_SHADOW_RADIUS,
} from "@/presentation/constants/workout/share-card"
import { ShareCardVariant } from "@/presentation/types/workout-share"
import { colors, shadows } from "@/shared/theme"
import { ShareCardContext } from "./context"

interface RootProps {
  children: ReactNode
  variant: ShareCardVariant
}

export function Root({ children, variant }: RootProps) {
  const {
    theme: { radii, spacing },
  } = useUnistyles()
  const dark = colors.dark.shareCard
  const light = colors.light.shareCard
  const sticker = dark.sticker

  const surfaces: Record<ShareCardVariant, ViewStyle> = {
    dark: {
      backgroundColor: dark.background,
      borderWidth: 1,
      borderColor: dark.border,
    },
    light: {
      backgroundColor: light.surface,
      borderWidth: 1,
      borderColor: light.border,
      ...shadows.light.card,
    },
    sticker: { backgroundColor: "transparent" },
  }
  const tokens = {
    dark,
    light,
    sticker,
  }[variant]

  return (
    <ShareCardContext
      value={{
        variant,
        radarPalette: variant,
        tokens: {
          title: tokens.title,
          text: tokens.text,
          muted: tokens.muted,
          accent: tokens.accent,
          divider: tokens.divider,
        },
        textStyle:
          variant === "sticker"
            ? {
                textShadowColor: sticker.textShadow,
                textShadowOffset: { width: 0, height: 1 },
                textShadowRadius: TEXT_SHADOW_RADIUS,
              }
            : undefined,
      }}
    >
      <View
        style={[
          {
            width: SHARE_CARD_WIDTH,
            paddingTop: spacing[5],
            paddingHorizontal: spacing[5.5],
            paddingBottom: PADDING_BOTTOM,
            gap: spacing[3.5],
            borderRadius: radii["3xl"],
          },
          surfaces[variant],
        ]}
      >
        {children}
      </View>
    </ShareCardContext>
  )
}
