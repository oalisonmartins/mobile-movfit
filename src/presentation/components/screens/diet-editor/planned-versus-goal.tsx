import { Sparkles } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BAR_HEIGHT,
  HINT_ICON_SIZE,
  VALUE_FONT_SIZE,
} from "@/constants/diet-editor/planned-versus-goal"
import { fonts, radii, spacing } from "@/constants/theme"
import { PlannedStatus } from "@/domain/types/planned-status"
import { Text } from "@/presentation/components/shared/text"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"

interface PlannedVersusGoalProps {
  plannedLabel: string
  targetLabel: string
  progress: number
  status: PlannedStatus
  statusLabel: string
  hint?: string
}

export const PlannedVersusGoal = ({
  plannedLabel,
  targetLabel,
  progress,
  status,
  statusLabel,
  hint,
}: PlannedVersusGoalProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietEditor } = colors
  const fillPercent = Math.round(Math.min(Math.max(progress, 0), 1) * 100)
  const statusColor =
    status === "onTarget"
      ? dietEditor.onTarget
      : status === "over"
        ? dietEditor.over
        : colors.text.muted

  return (
    <View
      accessible
      accessibilityLabel={`${DIET_EDITOR_COPY.plannedVersusGoal}: ${plannedLabel}${targetLabel}. ${statusLabel}`}
      style={[styles.card, { backgroundColor: dietEditor.card }]}
    >
      <View style={styles.header}>
        <Text variant="sm" tone="muted">
          {DIET_EDITOR_COPY.plannedVersusGoal}
        </Text>

        <Text style={styles.value}>
          {plannedLabel}

          <Text variant="sm" tone="muted" style={styles.target}>
            {targetLabel}
          </Text>
        </Text>
      </View>

      <View
        style={[styles.track, { backgroundColor: dietEditor.progressTrack }]}
      >
        <View
          style={[
            styles.fill,
            {
              width: `${fillPercent}%`,
              backgroundColor:
                status === "over"
                  ? dietEditor.progressOver
                  : dietEditor.progressFill,
            },
          ]}
        />
      </View>

      <Text
        variant={status === "onTarget" ? "captionStrong" : "caption"}
        color={statusColor}
        accessibilityLiveRegion="polite"
      >
        {statusLabel}
      </Text>

      {!!hint && (
        <View style={[styles.hint, { borderTopColor: dietEditor.divider }]}>
          <Sparkles size={HINT_ICON_SIZE} color={dietEditor.dashedIcon} />

          <Text
            variant="caption"
            color={dietEditor.onTarget}
            style={styles.hintText}
          >
            {hint}
          </Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    gap: spacing[2],
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[4],
    borderRadius: radii["2xl"],
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: spacing[2],
  },
  value: {
    fontFamily: fonts.extrabold,
    fontSize: VALUE_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  target: {
    fontFamily: fonts.semibold,
  },
  track: {
    height: BAR_HEIGHT,
    borderRadius: radii.full,
    overflow: "hidden",
  },
  fill: {
    height: BAR_HEIGHT,
    borderRadius: radii.full,
  },
  hint: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingTop: spacing[2],
    borderTopWidth: 1,
    gap: spacing[1.5],
  },
  hintText: {
    flexShrink: 1,
  },
})
