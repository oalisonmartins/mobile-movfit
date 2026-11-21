import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { radii } from "@/constants/theme"

const BLOCK_SIZE = 32
const ICON_SIZE = 17
const ICON_STROKE_WIDTH = 2.4

export type ToastKind = "success" | "error" | "info" | "warning" | "removed"

const ICON_BY_KIND: Record<ToastKind, IconName> = {
  success: "check",
  error: "alert",
  info: "info",
  warning: "alert",
  removed: "trash",
}

type Props = {
  kind: ToastKind
}

export const ToastIcon = ({ kind }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const kindColors = colors.toast[kind]

  return (
    <View
      style={[styles.block, { backgroundColor: kindColors.iconBackground }]}
    >
      <Icon
        name={ICON_BY_KIND[kind]}
        size={ICON_SIZE}
        color={kindColors.icon}
        strokeWidth={ICON_STROKE_WIDTH}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  block: {
    width: BLOCK_SIZE,
    height: BLOCK_SIZE,
    borderRadius: radii.md,
    alignItems: "center",
    justifyContent: "center",
  },
})
