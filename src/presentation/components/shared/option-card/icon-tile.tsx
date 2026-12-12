import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { TILE_RADIUS, TILE_SIZE } from "@/constants/option-card"
import { sizes, type ToneName } from "@/constants/theme"
import { Icon, type IconName } from "@/presentation/components/shared/icon"

interface IconTileProps {
  name: IconName
  tone?: ToneName
}

export const IconTile = ({ name, tone = "brand" }: IconTileProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  styles.useVariants({ tone })

  const toneColors = colors.tones[tone]
  const iconColor = tone === "brand" ? colors.text.brand : toneColors.dot

  return (
    <View style={styles.tile}>
      <Icon name={name} size={sizes.icon.lg} color={iconColor} />
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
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
}))
