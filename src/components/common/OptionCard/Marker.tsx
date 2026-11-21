import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { radii, sizes, spacing } from "@/constants/theme"
import { useOptionCard } from "./context"

const MARKER_SIZE = 24
const ROW_MARKER_SIZE = 22
const CHECK_STROKE_WIDTH = 3

export const Marker = () => {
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
      {isSelected ? (
        <Icon
          name="check"
          size={sizes.icon.xs}
          color={choice.checkIcon}
          strokeWidth={CHECK_STROKE_WIDTH}
        />
      ) : null}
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
