import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"
import { HYDRATION_COPY } from "@/copies/screens/hydration"

type Props = {
  consumedLabel: string
  targetLabel: string
  statusLabel: string
  isGoalReached: boolean
}

export const HydrationStatus = ({
  consumedLabel,
  targetLabel,
  statusLabel,
  isGoalReached,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { status } = colors.water

  return (
    <View style={styles.container}>
      <Text variant="display" style={styles.consumed}>
        {consumedLabel}
      </Text>
      <Text variant="bodyLg" tone="secondary">
        {targetLabel}
      </Text>
      <Text
        variant="bodyStrong"
        color={isGoalReached ? status.done : status.pending}
        accessibilityLiveRegion="polite"
      >
        {statusLabel}
      </Text>
      <Text variant="caption" tone="muted" style={styles.hint}>
        {HYDRATION_COPY.goalHint}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacing[1.5],
  },
  consumed: {
    fontVariant: ["tabular-nums"],
  },
  hint: {
    marginTop: spacing[2],
  },
})
