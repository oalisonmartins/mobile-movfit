import { type LucideIcon } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ICONS,
  TAB_HEIGHT,
} from "@/presentation/constants/progress/progress-tabs"
import { Text } from "@/shared/components/text"
import { fonts, radii, sizes, spacing } from "@/shared/theme"

type ProgressView = keyof typeof ICONS

interface ProgressTabsProps<T extends ProgressView> {
  options: readonly { value: T; label: string }[]
  value: T
  accessibilityLabel: string
  onChange: (value: T) => void
}

export function ProgressTabs<T extends ProgressView>({
  options,
  value,
  accessibilityLabel,
  onChange,
}: ProgressTabsProps<T>) {
  const {
    theme: { colors },
  } = useUnistyles()
  const area = colors.area.progress

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={styles.container}
    >
      {options.map(option => {
        const isSelected = option.value === value
        const Icon: LucideIcon = ICONS[option.value]
        const color = isSelected ? area.ink : colors.text.muted

        return (
          <Pressable
            key={option.value}
            onPress={() => {
              onChange(option.value)
            }}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            style={[styles.tab, isSelected && { backgroundColor: area.soft }]}
          >
            <Icon size={sizes.icon.sm} color={color} />

            <Text
              variant="sm"
              color={color}
              style={isSelected ? styles.selectedLabel : styles.label}
            >
              {option.label}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      padding: spacing[1],
      borderRadius: radii.full,
      backgroundColor: theme.colors.surface.card,
    },
    tab: {
      flex: 1,
      height: TAB_HEIGHT,
      borderRadius: radii.full,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: spacing[1.5],
    },
    label: {
      fontFamily: fonts.bold,
    },
    selectedLabel: {
      fontFamily: fonts.extrabold,
    },
  }
})
