import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  CELL_BORDER_WIDTH,
  CELL_HEIGHT,
  CELL_RADIUS,
  ICON_BOX_RADIUS,
  ICON_BOX_SIZE,
  ICON_STROKE_WIDTH,
} from "@/constants/new-folder-cell"
import { motion, sizes, spacing } from "@/constants/theme"
import { PlanFolderArea } from "@/domain/types/plan-folder"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface NewFolderCellProps {
  label: string
  area: PlanFolderArea
  onPress: () => void
}

export const NewFolderCell = ({ label, area, onPress }: NewFolderCellProps) => {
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
