import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, radii, sizes, spacing } from "@/constants/theme"

interface HydrationAmountOption {
  amount: number
  label: string
}

type Props = {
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
}: Props) => {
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
        {
          borderColor: colors.surface.borderStrong,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      <Text variant="bodyStrong" color={color}>
        {label}
      </Text>
    </Pressable>
  )

  return (
    <View
      style={[styles.container, { backgroundColor: colors.surface.background }]}
    >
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

const styles = StyleSheet.create({
  container: {
    gap: spacing[2.5],
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[4],
    borderRadius: radii.card,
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
  },
})
