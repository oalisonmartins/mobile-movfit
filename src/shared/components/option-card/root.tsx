import { type ReactNode, useMemo } from "react"
import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BORDER_WIDTH,
  COMPACT_MIN_HEIGHT,
  ROW_MIN_HEIGHT,
  TILE_MIN_HEIGHT,
} from "@/shared/constants/option-card"
import { radii, spacing } from "@/shared/theme"
import { OptionCardContext, type OptionCardLayout } from "./context"
import { Marker } from "./marker"

interface RootProps {
  children: ReactNode
  isSelected: boolean
  accessibilityLabel: string
  accessibilityHint?: string
  layout?: OptionCardLayout
  mode?: "radio" | "checkbox"
  onPress: () => void
}

export function Root({
  children,
  isSelected,
  accessibilityLabel,
  accessibilityHint,
  layout = "tile",
  mode = "radio",
  onPress,
}: RootProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const { choice } = colors
  const contextValue = useMemo(() => {
    return { isSelected, layout }
  }, [isSelected, layout])
  const isRadio = mode === "radio"

  return (
    <OptionCardContext.Provider value={contextValue}>
      <Pressable
        onPress={onPress}
        accessibilityRole={isRadio ? "radio" : "checkbox"}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ checked: isSelected }}
        style={({ pressed }) => {
          return [
            styles[layout],
            {
              backgroundColor: isSelected
                ? choice.selectedBackground
                : choice.background,
              borderColor: isSelected ? choice.selectedBorder : "transparent",
              opacity: pressed ? motion.pressedOpacity : 1,
            },
          ]
        }}
      >
        {children}

        {!(layout === "compact") && <Marker />}
      </Pressable>
    </OptionCardContext.Provider>
  )
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minHeight: TILE_MIN_HEIGHT,
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[3.5],
    gap: spacing[2.5],
    borderRadius: radii.card,
    borderWidth: BORDER_WIDTH,
  },
  compact: {
    flex: 1,
    minHeight: COMPACT_MIN_HEIGHT,
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[2],
    gap: spacing[0.5],
    borderRadius: radii.tile,
    borderWidth: BORDER_WIDTH,
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    minHeight: ROW_MIN_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3.5],
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[3.5],
    borderRadius: radii.tile,
    borderWidth: BORDER_WIDTH,
  },
})
