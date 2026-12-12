import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { DIMENSIONS, REST_BORDER_WIDTH } from "@/constants/letter-tile"
import { Text } from "@/presentation/components/shared/text"

export type LetterTileSize = keyof typeof DIMENSIONS
export type LetterTileVariant = "solid" | "soft" | "done" | "rest"

interface LetterTileProps {
  letter: string | null
  size?: LetterTileSize
  variant?: LetterTileVariant
}

export const LetterTile = ({
  letter,
  size = "md",
  variant = "soft",
}: LetterTileProps) => {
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
      {!!letter && (
        <Text
          variant="panelTitle"
          color={variantStyles.color}
          style={{ fontSize: dimensions.fontSize }}
        >
          {letter}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  tile: {
    alignItems: "center",
    justifyContent: "center",
  },
})
