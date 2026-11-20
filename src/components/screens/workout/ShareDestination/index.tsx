import type { LucideIcon } from "lucide-react-native"
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

const BUTTON_SIZE = 52

type Props = {
  icon: LucideIcon
  label: string
  isBusy?: boolean
  isDisabled?: boolean
  onPress: () => void
}

export const ShareDestination = ({
  icon: Icon,
  label,
  isBusy = false,
  isDisabled = false,
  onPress,
}: Props) => {
  const {
    theme: { colors, radii, sizes, spacing, motion },
  } = useUnistyles()
  const destination = colors.shareCard.destination

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled || isBusy}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: isBusy }}
      style={({ pressed }) => [
        styles.container,
        { gap: spacing[1.5], opacity: pressed ? motion.pressedOpacity : 1 },
      ]}
    >
      <View
        style={[
          styles.circle,
          {
            borderRadius: radii.full,
            backgroundColor: destination.background,
            borderColor: destination.border,
          },
        ]}
      >
        {isBusy ? (
          <ActivityIndicator color={colors.status.activityIndicator} />
        ) : (
          <Icon size={sizes.icon.lg} color={destination.icon} />
        )}
      </View>
      <Text variant="caption" style={styles.label}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  circle: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    textAlign: "center",
  },
})
