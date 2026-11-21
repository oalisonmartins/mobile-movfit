import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import type { IconName } from "@/components/common/Icon/icons"
import { radii } from "@/constants/theme"
import { useResultMessage } from "./context"

const HALO_SIZE = 104
const ICON_SIZE = 44
const ICON_STROKE_WIDTH = 1.6

type Props = {
  icon: IconName
}

export const Halo = ({ icon }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { tone } = useResultMessage()
  const toneColors = colors.auth.result[tone]

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.halo, { backgroundColor: toneColors.background }]}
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

const styles = StyleSheet.create({
  halo: {
    width: HALO_SIZE,
    height: HALO_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
})
