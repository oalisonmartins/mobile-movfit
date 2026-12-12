import type { ComponentProps } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { SYMBOL_HEIGHT, WORDMARK_HEIGHT } from "@/constants/auth/brand-hero"
import { spacing } from "@/constants/theme"
import { BrandHalo } from "@/presentation/components/shared/brand-halo"
import { BrandMark } from "@/presentation/components/shared/brand-mark"
import { AreaChips } from "./area-chips"

interface BrandHeroProps {
  brandLabel: string
  areas: ComponentProps<typeof AreaChips>["areas"]
}

export const BrandHero = ({ brandLabel, areas }: BrandHeroProps) => {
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
