import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { HEIGHTS } from "@/shared/constants/input"
import { radii, spacing } from "@/shared/theme"
import { Option } from "@/shared/types/option"

interface SegmentedTabsProps<T extends string> {
  options: Option<T>[]
  value?: T
  size?: "sm" | "default"
  isFullWidth?: boolean
  onChange: (value: T) => void
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  size = "default",
  isFullWidth,
  onChange,
}: SegmentedTabsProps<T>) {
  const {
    theme: { colors, shadows },
  } = useUnistyles()
  const { segmented } = colors

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.container,
        {
          backgroundColor: segmented.background,
          alignSelf: isFullWidth ? "stretch" : "flex-start",
        },
      ]}
    >
      {options.map(option => {
        const selected = option.value === value

        return (
          <Pressable
            key={option.value}
            onPress={() => {
              onChange(option.value)
            }}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={[
              styles.tab,
              {
                flex: isFullWidth ? 1 : undefined,
                height: HEIGHTS[size],
                backgroundColor: selected
                  ? segmented.activeBackground
                  : "transparent",
              },
              selected && shadows.card,
            ]}
          >
            <Text
              variant="label"
              color={selected ? segmented.activeText : segmented.item}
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
    gap: 2,
    padding: 3,
    borderRadius: radii.control,
  },
  tab: {
    minWidth: 48,
    paddingHorizontal: spacing[3],
    borderRadius: radii.control,
    alignItems: "center",
    justifyContent: "center",
  },
})
