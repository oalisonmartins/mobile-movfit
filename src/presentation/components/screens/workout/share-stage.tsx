import type { ReactNode } from "react"
import { View, type ViewStyle } from "react-native"
import Svg, { Defs, Pattern, Rect } from "react-native-svg"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { radii, colors as themeColors } from "@/constants/theme"
import {
  SHARE_STAGE_HEIGHT,
  STRIPE_SIZE,
} from "@/constants/workout/share-stage"
import type { ShareCardVariant } from "@/domain/types/workout-share"
import { Text } from "@/presentation/components/shared/text"

interface ShareStageProps {
  children: ReactNode
  variant: ShareCardVariant
}

export const ShareStage = ({ children, variant }: ShareStageProps) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const stage = colors.shareCard.stage
  const stickerStage = themeColors.dark.shareCard.stage

  const backgrounds: Record<ShareCardVariant, ViewStyle> = {
    dark: {
      backgroundColor: stage.solid,
      borderWidth: 1,
      borderColor: stage.border,
    },
    light: { backgroundColor: stage.tinted },
    sticker: { backgroundColor: stickerStage.stripeB },
  }

  return (
    <View
      accessibilityLabel="Prévia do card de compartilhamento"
      style={[styles.container, backgrounds[variant]]}
    >
      {variant === "sticker" && (
        <>
          <Svg
            width="100%"
            height="100%"
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          >
            <Defs>
              <Pattern
                id="share-stage-stripes"
                patternUnits="userSpaceOnUse"
                width={STRIPE_SIZE}
                height={STRIPE_SIZE}
                patternTransform="rotate(45)"
              >
                <Rect
                  width={STRIPE_SIZE / 2}
                  height={STRIPE_SIZE}
                  fill={stickerStage.stripeA}
                />
              </Pattern>
            </Defs>

            <Rect width="100%" height="100%" fill="url(#share-stage-stripes)" />
          </Svg>

          <Text
            variant="captionStrong"
            color={stickerStage.hint}
            style={[styles.hint, { bottom: spacing[4] }]}
          >
            Sua foto aparece aqui
          </Text>
        </>
      )}

      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: SHARE_STAGE_HEIGHT,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.card,
  },
  hint: {
    position: "absolute",
    alignSelf: "center",
  },
})
