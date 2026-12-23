import type { LucideIcon } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { TILE_SIZE } from "@/shared/constants/settings"
import { radii, type ToneName } from "@/shared/theme"

interface IconTileProps {
  icon: LucideIcon
  tone: ToneName
}

export function IconTile({ icon: Icon, tone }: IconTileProps) {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  styles.useVariants({ tone })

  const toneColors = colors.tones[tone]

  return (
    <View style={styles.container}>
      <Icon size={sizes.icon.sm} color={toneColors.ink} strokeWidth={2.2} />
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      width: TILE_SIZE,
      height: TILE_SIZE,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radii.md,
      variants: {
        tone: {
          success: { backgroundColor: theme.colors.tones.success.soft },
          info: { backgroundColor: theme.colors.tones.info.soft },
          warning: { backgroundColor: theme.colors.tones.warning.soft },
          brand: { backgroundColor: theme.colors.tones.brand.soft },
          neutral: { backgroundColor: theme.colors.tones.neutral.soft },
          pink: { backgroundColor: theme.colors.tones.pink.soft },
          danger: { backgroundColor: theme.colors.tones.danger.soft },
        },
      },
    },
  }
})
