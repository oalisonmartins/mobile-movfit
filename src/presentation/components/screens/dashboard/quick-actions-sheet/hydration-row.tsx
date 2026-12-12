import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fonts, radii, sizes, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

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

export const HydrationRow = ({
  title,
  summary,
  amountOptions,
  customLabel,
  onAddAmount,
  onCustom,
}: HydrationRowProps) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const hydrationColors = colors.area.hydration

  const renderButton = (label: string, color: string, onPress: () => void) => (
    <Pressable
      key={label}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.button,
        { opacity: pressed ? motion.pressedOpacity : 1 },
      ]}
    >
      <Text variant="bodyStrong" color={color}>
        {label}
      </Text>
    </Pressable>
  )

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
        {amountOptions.map(option =>
          renderButton(option.label, hydrationColors.ink, () =>
            onAddAmount(option.amount),
          ),
        )}

        {renderButton(customLabel, colors.text.primary, onCustom)}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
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
}))
