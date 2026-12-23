import { ChevronRight, Sparkles } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { REASON_ICONS } from "@/presentation/constants/hydration/hydration-status"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"
import { Text } from "@/shared/components/text"
import { motion, sizes, spacing } from "@/shared/theme"

interface HydrationStatusProps {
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

export function HydrationStatus({
  consumedLabel,
  targetLabel,
  statusLabel,
  isGoalReached,
  reason,
}: HydrationStatusProps) {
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

      {!!reason && (
        <Pressable
          onPress={reason.onPress}
          accessibilityRole="button"
          accessibilityLabel={`${reason.label}. ${HYDRATION_COPY.openBreakdown}`}
          hitSlop={spacing[2]}
          style={({ pressed }) => {
            return [styles.reason, pressed && styles.pressed]
          }}
        >
          {reason.isHighlighted && (
            <ReasonIcon size={sizes.icon.xs} color={colors.hydration.ring} />
          )}

          <Text
            variant="captionStrong"
            tone={reason.isHighlighted ? "info" : "muted"}
            style={styles.reasonText}
          >
            {reason.label}
          </Text>

          <ChevronRight size={sizes.icon.xs} color={colors.hydration.ring} />
        </Pressable>
      )}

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
