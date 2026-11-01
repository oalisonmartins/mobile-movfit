import { Pressable, StyleSheet, View } from "react-native"
import { radii, spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"
import { Option } from "./types"

type SegmentedTabsProps<T extends string> = {
  options: Option<T>[]
  value?: T
  onChange: (value: T) => void
  size?: "sm" | "default"
  fullWidth?: boolean
}

const HEIGHTS = { sm: 36, default: 40 } as const

export const SegmentedTabs = <T extends string>({
  options,
  value,
  onChange,
  size = "default",
  fullWidth,
}: SegmentedTabsProps<T>) => {
  const { colors, shadows } = useTheme()
  const { segmented } = colors

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.container,
        { backgroundColor: segmented.background, alignSelf: fullWidth ? "stretch" : "flex-start" },
      ]}
    >
      {options.map(option => {
        const selected = option.value === value

        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={[
              styles.tab,
              {
                flex: fullWidth ? 1 : undefined,
                height: HEIGHTS[size],
                backgroundColor: selected ? segmented.activeBackground : "transparent",
              },
              selected && shadows.card,
            ]}
          >
            <Text variant="label" color={selected ? segmented.activeText : segmented.item}>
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
