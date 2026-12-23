import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import {
  COMPACT_HEIGHT,
  COMPACT_HIT_SLOP,
} from "@/shared/constants/segmented-control"
import { radii, sizes, spacing } from "@/shared/theme"
import type { Option } from "@/shared/types/option"

interface SegmentedControlProps<T extends string> {
  options: Option<T>[]
  value?: T
  accessibilityLabel: string
  size?: "default" | "compact"
  onChange: (value: T) => void
}

export function SegmentedControl<T extends string>({
  options,
  value,
  accessibilityLabel,
  size = "default",
  onChange,
}: SegmentedControlProps<T>) {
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
            onPress={() => {
              onChange(option.value)
            }}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityHint={option.description}
            accessibilityState={{ checked: isSelected }}
            hitSlop={isCompact ? COMPACT_HIT_SLOP : undefined}
            style={({ pressed }) => {
              return [
                isCompact ? styles.compactItem : styles.item,
                {
                  backgroundColor: isSelected
                    ? selectedBackground
                    : "transparent",
                  opacity: pressed && !isSelected ? motion.pressedOpacity : 1,
                },
              ]
            }}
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
