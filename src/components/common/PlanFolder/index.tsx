import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { radii } from "@/constants/theme"
import type { MacroGrams } from "@/utils/nutrition/get-macro-calorie-shares"
import { Front } from "./Front"
import { Sheets } from "./Sheets"
import {
  FOLDER_DIMENSIONS,
  type PlanFolderArea,
  type PlanFolderSheet,
  type PlanFolderSize,
} from "./types"

const TAB_HEIGHT = 24
const BACK_OFFSET = 14

type Props = {
  name: string
  meta: string
  sheets: PlanFolderSheet[]
  onPress: () => void
  size?: PlanFolderSize
  area?: PlanFolderArea
  value?: string
  macroGrams?: MacroGrams
  activeLabel?: string
}

export const PlanFolder = ({
  name,
  meta,
  sheets,
  onPress,
  size = "lg",
  area = "workout",
  value,
  macroGrams,
  activeLabel,
}: Props) => {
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
