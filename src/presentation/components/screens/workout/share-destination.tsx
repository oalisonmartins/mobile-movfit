import type { LucideIcon } from "lucide-react-native"
import { ActivityIndicator, Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { BUTTON_SIZE } from "@/presentation/constants/workout/share-destination"
import { Text } from "@/shared/components/text"
import { radii } from "@/shared/theme"

interface ShareDestinationProps {
  icon: LucideIcon
  label: string
  isBusy?: boolean
  isDisabled?: boolean
  onPress: () => void
}

export function ShareDestination({
  icon: Icon,
  label,
  isBusy = false,
  isDisabled = false,
  onPress,
}: ShareDestinationProps) {
  const {
    theme: { colors, sizes, spacing, motion },
  } = useUnistyles()
  const destination = colors.shareCard.destination

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled || isBusy}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: isBusy }}
      style={({ pressed }) => {
        return [
          styles.container,
          { gap: spacing[1.5], opacity: pressed ? motion.pressedOpacity : 1 },
        ]
      }}
    >
      <View style={styles.circle}>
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

const styles = StyleSheet.create(theme => {
  return {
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
      backgroundColor: theme.colors.shareCard.destination.background,
      borderColor: theme.colors.shareCard.destination.border,
      borderRadius: radii.full,
    },
    label: {
      textAlign: "center",
    },
  }
})
