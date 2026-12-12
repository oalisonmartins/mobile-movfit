import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  HALO_SIZE,
  ICON_SIZE,
  ICON_STROKE_WIDTH,
} from "@/constants/auth/result-message"
import { radii } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import type { IconName } from "@/presentation/components/shared/icon/icons"
import { useResultMessage } from "./context"

interface HaloProps {
  icon: IconName
}

export const Halo = ({ icon }: HaloProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { tone } = useResultMessage()

  styles.useVariants({ tone })

  const toneColors = colors.auth.result[tone]

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.halo}
    >
      <Icon
        name={icon}
        size={ICON_SIZE}
        color={toneColors.icon}
        strokeWidth={ICON_STROKE_WIDTH}
      />
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  halo: {
    width: HALO_SIZE,
    height: HALO_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
    variants: {
      tone: {
        warning: {
          backgroundColor: theme.colors.auth.result.warning.background,
        },
        brand: { backgroundColor: theme.colors.auth.result.brand.background },
      },
    },
  },
}))
