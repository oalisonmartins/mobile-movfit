import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BACK_OFFSET,
  FOLDER_DIMENSIONS,
  TAB_HEIGHT,
} from "@/constants/plan-folder"
import { radii } from "@/constants/theme"
import {
  type PlanFolderArea,
  type PlanFolderSheet,
  type PlanFolderSize,
} from "@/domain/types/plan-folder"
import type { MacroGrams } from "@/utils/nutrition/get-macro-calorie-shares/types"
import { Front } from "./front"
import { Sheets } from "./sheets"

interface PlanFolderProps {
  name: string
  meta: string
  sheets: PlanFolderSheet[]
  size?: PlanFolderSize
  area?: PlanFolderArea
  value?: string
  macroGrams?: MacroGrams
  activeLabel?: string
  onPress: () => void
}

export const PlanFolder = ({
  name,
  meta,
  sheets,
  size = "lg",
  area = "workout",
  value,
  macroGrams,
  activeLabel,
  onPress,
}: PlanFolderProps) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const isActive = activeLabel !== undefined
  const palette = colors.folder[area][isActive ? "active" : "idle"]
  const dimensions = FOLDER_DIMENSIONS[size]
  const accessibilityLabel = [
    isActive ? `${name}, ${activeLabel}` : name,
    value,
    meta,
  ]
    .filter(Boolean)
    .join(". ")

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.container,
        size === "sm" && styles.compact,
        {
          height: dimensions.height,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      <View
        style={[
          styles.tab,
          {
            width: dimensions.tabWidth,
            backgroundColor: palette.back,
          },
        ]}
      />

      <View
        style={[
          styles.back,
          {
            borderTopRightRadius: dimensions.radius,
            borderBottomLeftRadius: dimensions.radius,
            borderBottomRightRadius: dimensions.radius,
            backgroundColor: palette.back,
          },
        ]}
      />

      <Sheets sheets={sheets} size={size} palette={palette} />

      <Front
        size={size}
        palette={palette}
        name={name}
        meta={meta}
        value={value}
        macroGrams={macroGrams}
        activeLabel={activeLabel}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    alignSelf: "stretch",
  },
  compact: {
    flex: 1,
  },
  tab: {
    position: "absolute",
    top: 0,
    left: 0,
    height: TAB_HEIGHT,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
  },
  back: {
    position: "absolute",
    top: BACK_OFFSET,
    left: 0,
    right: 0,
    bottom: 0,
  },
})

export type { PlanFolderSheet }
