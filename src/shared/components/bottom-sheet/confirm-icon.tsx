import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import { CONFIRM_ICON_BLOCK_SIZE } from "@/shared/constants/bottom-sheet"
import { sizes, type ToneName } from "@/shared/theme"
import type { IconName } from "@/shared/types/icon"

interface ConfirmIconProps {
  name: IconName
  tone: ToneName
}

export function ConfirmIcon({ name, tone }: ConfirmIconProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  styles.useVariants({ tone })

  const iconColor =
    tone === "brand" ? colors.text.brand : colors.tones[tone].dot

  return (
    <View style={styles.block}>
      <Icon name={name} size={sizes.icon.xl} color={iconColor} />
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    block: {
      width: CONFIRM_ICON_BLOCK_SIZE,
      height: CONFIRM_ICON_BLOCK_SIZE,
      borderRadius: theme.radii.tile,
      alignItems: "center",
      justifyContent: "center",
      variants: {
        tone: {
          info: { backgroundColor: theme.colors.tones.info.soft },
          brand: { backgroundColor: theme.colors.tones.brand.soft },
          neutral: { backgroundColor: theme.colors.tones.neutral.soft },
          success: { backgroundColor: theme.colors.tones.success.soft },
          warning: { backgroundColor: theme.colors.tones.warning.soft },
          pink: { backgroundColor: theme.colors.tones.pink.soft },
          danger: { backgroundColor: theme.colors.tones.danger.soft },
        },
      },
    },
  }
})
