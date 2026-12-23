import type { LucideIcon } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { OPTION_HEIGHT } from "@/shared/constants/pill-switch"
import { radii, sizes, spacing } from "@/shared/theme"

type Option<T extends string> = {
  value: T
  label: string
  icon?: LucideIcon
}

interface PillSwitchProps<T extends string> {
  options: readonly Option<T>[]
  value: T
  accessibilityLabel: string
  onChange: (value: T) => void
}

export function PillSwitch<T extends string>({
  options,
  value,
  accessibilityLabel,
  onChange,
}: PillSwitchProps<T>) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      style={styles.container}
    >
      {options.map(option => {
        const isSelected = option.value === value
        const OptionIcon = option.icon

        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            onPress={() => {
              onChange(option.value)
            }}
            style={[
              styles.option,
              isSelected && { backgroundColor: colors.progress.track },
            ]}
          >
            {!!OptionIcon && (
              <OptionIcon
                size={sizes.icon.sm}
                color={isSelected ? colors.text.primary : colors.text.muted}
              />
            )}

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

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      padding: spacing[1],
      borderRadius: radii.full,
      backgroundColor: theme.colors.surface.card,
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
  }
})
