import type { ComponentProps } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  SYMBOL_HEIGHT,
  WORDMARK_HEIGHT,
} from "@/presentation/constants/brand-hero"
import { BrandHalo } from "@/shared/components/brand-halo"
import { BrandMark } from "@/shared/components/brand-mark"
import { AreaChips } from "./area-chips"

interface AuthBrandHeroProps {
  brandLabel: string
  chips: ComponentProps<typeof AreaChips>["chips"]
}

export function AuthBrandHero({ brandLabel, chips }: AuthBrandHeroProps) {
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

      <AreaChips chips={chips} />
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing[6],
    },
    brand: {
      alignItems: "center",
      gap: theme.spacing[6],
    },
  }
})
