import { ChevronRight, Dumbbell, Sparkles, Sun } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { motion, sizes, spacing } from "@/constants/theme"
import { HYDRATION_COPY } from "@/copies/screens/hydration"

const REASON_ICONS = {
  heat: Sun,
  workout: Dumbbell,
  other: Sparkles,
} as const

type Props = {
  consumedLabel: string
  targetLabel: string
  statusLabel: string
  isGoalReached: boolean
  reason?: {
    label: string
    isHighlighted: boolean
    cause: "heat" | "workout" | "other"
    onPress: () => void
  }
}

export const HydrationStatus = ({
  consumedLabel,
  targetLabel,
  statusLabel,
  isGoalReached,
  reason,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { status } = colors.hydration

  const ReasonIcon = reason ? REASON_ICONS[reason.cause] : Sparkles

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
      {reason ? (
        <Pressable
          onPress={reason.onPress}
          accessibilityRole="button"
          accessibilityLabel={`${reason.label}. ${HYDRATION_COPY.openBreakdown}`}
          hitSlop={spacing[2]}
          style={({ pressed }) => [styles.reason, pressed && styles.pressed]}
        >
          {reason.isHighlighted ? (
            <ReasonIcon size={sizes.icon.xs} color={colors.hydration.ring} />
          ) : null}
          <Text
            variant="captionStrong"
            tone={reason.isHighlighted ? "info" : "muted"}
            style={styles.reasonText}
          >
            {reason.label}
          </Text>
          <ChevronRight size={sizes.icon.xs} color={colors.hydration.ring} />
        </Pressable>
      ) : null}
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
  reason: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
    minHeight: sizes.minTouch,
  },
  reasonText: {
    flexShrink: 1,
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
