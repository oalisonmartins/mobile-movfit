import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import {
  BLOCK_SIZE,
  ICON_BY_KIND,
  ICON_SIZE,
  ICON_STROKE_WIDTH,
} from "@/shared/constants/toast"
import { radii } from "@/shared/theme"
import { ToastKind } from "@/shared/types/toast"

interface ToastIconProps {
  kind: ToastKind
}

export function ToastIcon({ kind }: ToastIconProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  styles.useVariants({
    kind,
  })

  const kindColors = colors.toast[kind]

  return (
    <View style={styles.block}>
      <Icon
        name={ICON_BY_KIND[kind]}
        size={ICON_SIZE}
        color={kindColors.icon}
        strokeWidth={ICON_STROKE_WIDTH}
      />
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    block: {
      width: BLOCK_SIZE,
      height: BLOCK_SIZE,
      borderRadius: radii.md,
      alignItems: "center",
      justifyContent: "center",
      variants: {
        kind: {
          success: {
            backgroundColor: theme.colors.toast.success.iconBackground,
          },
          error: {
            backgroundColor: theme.colors.toast.error.iconBackground,
          },
          info: {
            backgroundColor: theme.colors.toast.info.iconBackground,
          },
          warning: {
            backgroundColor: theme.colors.toast.warning.iconBackground,
          },
          removed: {
            backgroundColor: theme.colors.toast.removed.iconBackground,
          },
        },
      },
    },
  }
})
