import type { LucideIcon } from "lucide-react-native"
import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"

const WATERMARK_LETTER_SIZE = 190
const WATERMARK_ICON_SIZE = 150

type Props = {
  letter?: string | null
  icon?: LucideIcon
  children: ReactNode
}

export const Root = ({ letter, icon: Icon, children }: Props) => {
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
        ) : Icon ? (
          <View style={styles.icon}>
            <Icon size={WATERMARK_ICON_SIZE} color={watermarkColor} />
          </View>
        ) : null}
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
