import type { LucideIcon } from "lucide-react-native"
import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  WATERMARK_ICON_SIZE,
  WATERMARK_LETTER_SIZE,
} from "@/constants/workout/workout-hero"
import { Panel } from "@/presentation/components/shared/panel"
import { Text } from "@/presentation/components/shared/text"

interface RootProps {
  children: ReactNode
  letter?: string | null
  icon?: LucideIcon
}

export const Root = ({ children, letter, icon: Icon }: RootProps) => {
  const {
    theme: { colors, fonts, spacing },
  } = useUnistyles()
  const watermarkColor = colors.workout.hero.watermark

  return (
    <Panel.Root tone="featured" padding={spacing[5]}>
      <View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.watermark}
      >
        {letter ? (
          <Text
            color={watermarkColor}
            style={{
              fontFamily: fonts.extrabold,
              fontSize: WATERMARK_LETTER_SIZE,
              lineHeight: WATERMARK_LETTER_SIZE,
            }}
            maxFontSizeMultiplier={1}
          >
            {letter}
          </Text>
        ) : (
          !!Icon && (
            <View style={styles.icon}>
              <Icon size={WATERMARK_ICON_SIZE} color={watermarkColor} />
            </View>
          )
        )}
      </View>

      {children}
    </Panel.Root>
  )
}

const styles = StyleSheet.create({
  watermark: {
    position: "absolute",
    right: -8,
    top: -24,
  },
  icon: {
    marginTop: 12,
  },
})
