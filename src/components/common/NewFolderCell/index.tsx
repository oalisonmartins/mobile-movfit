import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import type { PlanFolderArea } from "@/components/common/PlanFolder/types"
import { Text } from "@/components/common/Text"
import { motion, sizes, spacing } from "@/constants/theme"

const CELL_HEIGHT = 164
const CELL_RADIUS = 18
const CELL_BORDER_WIDTH = 1.5
const ICON_BOX_SIZE = 44
const ICON_BOX_RADIUS = 14
const ICON_STROKE_WIDTH = 2.4

type Props = {
  label: string
  area: PlanFolderArea
  onPress: () => void
}

export const NewFolderCell = ({ label, area, onPress }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { newCell } = colors.folder
  const areaColors = newCell[area]

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.cell,
        { borderColor: newCell.border },
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[styles.iconBox, { backgroundColor: areaColors.iconBackground }]}
      >
        <Icon
          name="plus"
          size={sizes.icon.lg}
          color={areaColors.accent}
          strokeWidth={ICON_STROKE_WIDTH}
        />
      </View>
      <Text variant="bodyStrong" color={areaColors.accent}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  cell: {
    flex: 1,
    height: CELL_HEIGHT,
    borderRadius: CELL_RADIUS,
    borderWidth: CELL_BORDER_WIDTH,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[2],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    borderRadius: ICON_BOX_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
})
