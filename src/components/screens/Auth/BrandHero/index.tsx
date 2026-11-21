import type { ComponentProps } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BrandHalo } from "@/components/common/BrandHalo"
import { BrandMark } from "@/components/common/BrandMark"
import { spacing } from "@/constants/theme"
import { AreaChips } from "./AreaChips"

const SYMBOL_HEIGHT = 108
const WORDMARK_HEIGHT = 30

type Props = {
  brandLabel: string
  areas: ComponentProps<typeof AreaChips>["areas"]
}

export const BrandHero = ({ brandLabel, areas }: Props) => {
  const {
    theme: { colors, gradients },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <BrandHalo />
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={brandLabel}
        style={styles.brand}
      >
        <BrandMark
          variant="symbol"
          height={SYMBOL_HEIGHT}
          gradient={gradients.wordmark}
        />
        <BrandMark
          variant="word"
          height={WORDMARK_HEIGHT}
          color={colors.text.primary}
        />
      </View>
      <AreaChips areas={areas} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[6],
  },
  brand: {
    alignItems: "center",
    gap: spacing[6],
  },
})
