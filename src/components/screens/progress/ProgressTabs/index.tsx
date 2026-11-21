import { type LucideIcon, Ruler, Scale } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, radii, sizes, spacing } from "@/constants/theme"

const TAB_HEIGHT = 40
const ICONS: Record<"weight" | "measurements", LucideIcon> = {
  weight: Scale,
  measurements: Ruler,
}

type ProgressView = keyof typeof ICONS

type Props<T extends ProgressView> = {
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  accessibilityLabel: string
}

export const ProgressTabs = <T extends ProgressView>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: Props<T>) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const area = colors.area.progress

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={[styles.container, { backgroundColor: colors.surface.card }]}
    >
      {options.map(option => {
        const isSelected = option.value === value
        const Icon: LucideIcon = ICONS[option.value]
        const color = isSelected ? area.ink : colors.text.muted

        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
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

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: spacing[1],
    borderRadius: radii.full,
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
})
