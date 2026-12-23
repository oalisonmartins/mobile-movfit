import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import {
  CHECK_STROKE_WIDTH,
  MARKER_SIZE,
  ROW_MARKER_SIZE,
} from "@/shared/constants/option-card"
import { useOptionCard } from "@/shared/hooks/components/use-option-card"
import { radii, sizes, spacing } from "@/shared/theme"

export function Marker() {
  const {
    theme: { colors },
  } = useUnistyles()
  const { isSelected, layout } = useOptionCard()
  const { choice } = colors

  return (
    <View
      style={[
        layout === "row" ? styles.rowMarker : styles.marker,
        isSelected
          ? { backgroundColor: choice.checkBackground }
          : { borderWidth: 1.5, borderColor: choice.border },
      ]}
    >
      {isSelected && (
        <Icon
          name="check"
          size={sizes.icon.xs}
          color={choice.checkIcon}
          strokeWidth={CHECK_STROKE_WIDTH}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  marker: {
    position: "absolute",
    top: spacing[3.5],
    right: spacing[3.5],
    width: MARKER_SIZE,
    height: MARKER_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  rowMarker: {
    width: ROW_MARKER_SIZE,
    height: ROW_MARKER_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
})
