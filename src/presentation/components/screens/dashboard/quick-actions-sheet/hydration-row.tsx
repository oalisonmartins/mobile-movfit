import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, radii, sizes, spacing } from "@/shared/theme"

interface HydrationAmountOption {
  amount: number
  label: string
}

interface HydrationRowProps {
  title: string
  summary: string
  amountOptions: HydrationAmountOption[]
  customLabel: string
  onAddAmount: (amount: number) => void
  onCustom: () => void
}

export function HydrationRow({
  title,
  summary,
  amountOptions,
  customLabel,
  onAddAmount,
  onCustom,
}: HydrationRowProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const hydrationColors = colors.area.hydration

  function renderButton(label: string, color: string, onPress: () => void) {
    return (
      <Pressable
        key={label}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={({ pressed }) => {
          return [
            styles.button,
            { opacity: pressed ? motion.pressedOpacity : 1 },
          ]
        }}
      >
        <Text variant="bodyStrong" color={color}>
          {label}
        </Text>
      </Pressable>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon
          name="droplet"
          size={sizes.icon.md}
          color={hydrationColors.accent}
        />

        <Text variant="bodyLg" style={styles.title}>
          {title}
        </Text>

        <Text variant="caption" tone="muted">
          {summary}
        </Text>
      </View>

      <View style={styles.buttons}>
        {amountOptions.map(option => {
          return renderButton(option.label, hydrationColors.ink, () => {
            onAddAmount(option.amount)
          })
        })}

        {renderButton(customLabel, colors.text.primary, onCustom)}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: spacing[2.5],
      paddingVertical: spacing[3.5],
      paddingHorizontal: spacing[4],
      borderRadius: radii.card,
      backgroundColor: theme.colors.surface.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[2.5],
    },
    title: {
      flex: 1,
      fontFamily: fonts.bold,
    },
    buttons: {
      flexDirection: "row",
      gap: spacing[2],
    },
    button: {
      flex: 1,
      height: sizes.minTouch,
      borderRadius: radii.full,
      borderWidth: 1,
      alignItems: "center",
      justifyContent: "center",
      borderColor: theme.colors.surface.borderStrong,
    },
  }
})
