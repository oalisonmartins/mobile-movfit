import type { LucideIcon } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"

const OPTION_HEIGHT = 40

type Option<T extends string> = {
  value: T
  label: string
  icon?: LucideIcon
}

type Props<T extends string> = {
  options: readonly Option<T>[]
  value: T
  onChange: (value: T) => void
  accessibilityLabel: string
}

export const PillSwitch = <T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: Props<T>) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      style={[styles.container, { backgroundColor: colors.surface.card }]}
    >
      {options.map(option => {
        const isSelected = option.value === value
        const OptionIcon = option.icon

        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            onPress={() => onChange(option.value)}
            style={[
              styles.option,
              isSelected && { backgroundColor: colors.progress.track },
            ]}
          >
            {OptionIcon ? (
              <OptionIcon
                size={sizes.icon.sm}
                color={isSelected ? colors.text.primary : colors.text.muted}
              />
            ) : null}
            <Text
              variant="label"
              tone={isSelected ? "primary" : "muted"}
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
    padding: spacing[1],
    borderRadius: radii.full,
  },
  option: {
    flex: 1,
    height: OPTION_HEIGHT,
    flexDirection: "row",
    gap: spacing[1.5],
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
  },
})
