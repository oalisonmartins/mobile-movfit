import { type ReactNode, useMemo } from "react"
import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { radii, spacing } from "@/constants/theme"
import { OptionCardContext, type OptionCardLayout } from "./context"
import { Marker } from "./Marker"

const TILE_MIN_HEIGHT = 156
const COMPACT_MIN_HEIGHT = 64
const ROW_MIN_HEIGHT = 66
const BORDER_WIDTH = 2

type Props = {
  isSelected: boolean
  onPress: () => void
  accessibilityLabel: string
  accessibilityHint?: string
  layout?: OptionCardLayout
  mode?: "radio" | "checkbox"
  children: ReactNode
}

export const Root = ({
  isSelected,
  onPress,
  accessibilityLabel,
  accessibilityHint,
  layout = "tile",
  mode = "radio",
  children,
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const { choice } = colors
  const contextValue = useMemo(
    () => ({ isSelected, layout }),
    [isSelected, layout],
  )
  const isRadio = mode === "radio"

  return (
    <OptionCardContext.Provider value={contextValue}>
      <Pressable
        onPress={onPress}
        accessibilityRole={isRadio ? "radio" : "checkbox"}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ checked: isSelected }}
        style={({ pressed }) => [
          styles[layout],
          {
            backgroundColor: isSelected
              ? choice.selectedBackground
              : choice.background,
            borderColor: isSelected ? choice.selectedBorder : "transparent",
            opacity: pressed ? motion.pressedOpacity : 1,
          },
        ]}
      >
        {children}
        {layout === "compact" ? null : <Marker />}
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
