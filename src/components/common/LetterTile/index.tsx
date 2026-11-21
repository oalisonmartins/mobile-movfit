import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fontSize } from "@/constants/theme"

const DIMENSIONS = {
  sm: { width: 30, height: 30, radius: 9, fontSize: fontSize.base },
  md: { width: 40, height: 40, radius: 12, fontSize: fontSize.lg },
  lg: { width: 42, height: 48, radius: 14, fontSize: 17 },
} as const

const REST_BORDER_WIDTH = 1.5

export type LetterTileSize = keyof typeof DIMENSIONS
export type LetterTileVariant = "solid" | "soft" | "done" | "rest"

type Props = {
  letter: string | null
  size?: LetterTileSize
  variant?: LetterTileVariant
}

export const LetterTile = ({
  letter,
  size = "md",
  variant = "soft",
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { palette } = colors
  const dimensions = DIMENSIONS[size]

  const variantStyles = {
    solid: { backgroundColor: palette.brand, color: palette.onBrand },
    soft: { backgroundColor: palette.brandSoft, color: palette.brandText },
    done: { backgroundColor: palette.successSoft, color: palette.success },
    rest: { backgroundColor: "transparent", color: palette.line2 },
  }[variant]

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.tile,
        {
          width: dimensions.width,
          height: dimensions.height,
          borderRadius: dimensions.radius,
          backgroundColor: variantStyles.backgroundColor,
        },
        variant === "rest" && {
          borderWidth: REST_BORDER_WIDTH,
          borderStyle: "dashed",
          borderColor: palette.line,
        },
      ]}
    >
      {letter ? (
        <Text
          variant="panelTitle"
          color={variantStyles.color}
          style={{ fontSize: dimensions.fontSize }}
        >
          {letter}
        </Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  tile: {
    alignItems: "center",
    justifyContent: "center",
  },
})
