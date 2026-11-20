import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { Option } from "@/components/common/Input"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"

const COMPACT_HEIGHT = 32
const COMPACT_HIT_SLOP = (sizes.minTouch - COMPACT_HEIGHT) / 2

type Props<T extends string> = {
  options: Option<T>[]
  value?: T
  onChange: (value: T) => void
  accessibilityLabel: string
  size?: "default" | "compact"
}

export const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
  size = "default",
}: Props<T>) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const isCompact = size === "compact"
  const { pill } = colors.choice

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      style={[
        isCompact ? styles.compactContainer : styles.container,
        {
          backgroundColor: isCompact
            ? colors.surface.background
            : pill.background,
        },
      ]}
    >
      {options.map(option => {
        const isSelected = option.value === value
        const selectedBackground = isCompact
          ? colors.palette.brandSoft
          : pill.selectedBackground
        const selectedText = isCompact ? colors.text.primary : pill.selectedText
        const idleText = isCompact ? colors.text.muted : pill.text

        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityHint={option.description}
            accessibilityState={{ checked: isSelected }}
            hitSlop={isCompact ? COMPACT_HIT_SLOP : undefined}
            style={({ pressed }) => [
              isCompact ? styles.compactItem : styles.item,
              {
                backgroundColor: isSelected
                  ? selectedBackground
                  : "transparent",
                opacity: pressed && !isSelected ? motion.pressedOpacity : 1,
              },
            ]}
          >
            <Text
              variant={isCompact ? "captionStrong" : "bodyStrong"}
              color={isSelected ? selectedText : idleText}
              numberOfLines={1}
            >
              {option.label}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[1],
    padding: spacing[1],
    borderRadius: radii.control,
  },
  item: {
    flex: 1,
    height: sizes.minTouch,
    paddingHorizontal: spacing[2],
    borderRadius: radii.control,
    alignItems: "center",
    justifyContent: "center",
  },
  compactContainer: {
    flexDirection: "row",
    alignSelf: "flex-start",
    padding: 3,
    borderRadius: radii.control,
  },
  compactItem: {
    height: COMPACT_HEIGHT,
    paddingHorizontal: spacing[3],
    borderRadius: radii.control,
    alignItems: "center",
    justifyContent: "center",
  },
})
