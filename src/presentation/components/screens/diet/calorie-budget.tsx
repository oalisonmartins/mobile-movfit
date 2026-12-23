import { ChevronRight, Dumbbell } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BAR_GAP,
  BAR_HEIGHT,
  REMAINING_LABEL_FONT_SIZE,
} from "@/presentation/constants/diet/calorie-budget"
import { DIET_COPY } from "@/presentation/copies/screens/diet"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, sizes, spacing } from "@/shared/theme"

interface CalorieBudgetProps {
  dietLabel: string
  remainingValue: string
  remainingLabel: string
  consumedLabel: string
  progress: number
  isOver: boolean
  dayLabel?: string
  accessibilityLabel: string
  onOpenTarget?: () => void
}

export function CalorieBudget({
  dietLabel,
  remainingValue,
  remainingLabel,
  consumedLabel,
  progress,
  isOver,
  dayLabel,
  accessibilityLabel,
  onOpenTarget,
}: CalorieBudgetProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { remainingBar } = colors.diet
  const accent = colors.area.diet.accent
  const fillPercent = Math.round(Math.min(Math.max(progress, 0), 1) * 100)
  const hasFill = fillPercent > 0
  const isFull = fillPercent >= 100

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onOpenTarget}
        disabled={!onOpenTarget}
        accessibilityRole="button"
        accessibilityLabel={`${dietLabel}. ${DIET_COPY.openTarget}`}
        hitSlop={spacing[2]}
        style={({ pressed }) => {
          return [styles.label, pressed && styles.pressed]
        }}
      >
        <Icon name="utensils" size={sizes.icon.sm} color={accent} />

        <Text variant="label" color={accent} numberOfLines={1}>
          {dietLabel}
        </Text>

        {!!onOpenTarget && <ChevronRight size={sizes.icon.xs} color={accent} />}
      </Pressable>

      <View
        accessible
        accessibilityLabel={accessibilityLabel}
        style={styles.texts}
      >
        <View style={styles.remaining}>
          <Text
            variant="display"
            style={styles.number}
            color={isOver ? colors.palette.warningInk : undefined}
          >
            {remainingValue}
          </Text>

          <Text style={styles.remainingLabel} tone="secondary">
            {remainingLabel}
          </Text>
        </View>

        <View style={styles.bar}>
          {hasFill && (
            <View
              style={[
                styles.fill,
                {
                  width: `${fillPercent}%`,
                  backgroundColor: isOver
                    ? remainingBar.over
                    : remainingBar.fill,
                },
                isFull && styles.fullFill,
              ]}
            />
          )}

          {!isFull && (
            <View
              style={[
                styles.track,
                { backgroundColor: remainingBar.track },
                !hasFill && styles.fullTrack,
              ]}
            />
          )}
        </View>

        <Text variant="caption" tone="muted" style={styles.number}>
          {consumedLabel}
        </Text>

        {!!dayLabel && (
          <View style={styles.dayLabel}>
            <Dumbbell size={sizes.icon.xs} color={colors.text.brand} />

            <Text variant="captionStrong" tone="secondary">
              {dayLabel}
            </Text>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1],
  },
  label: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
  texts: {
    gap: spacing[1],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  dayLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
  remaining: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing[2],
  },
  number: {
    fontVariant: ["tabular-nums"],
  },
  remainingLabel: {
    fontFamily: fonts.semibold,
    fontSize: REMAINING_LABEL_FONT_SIZE,
  },
  bar: {
    flexDirection: "row",
    gap: BAR_GAP,
    height: BAR_HEIGHT,
    marginTop: spacing[1.5],
  },
  fill: {
    borderTopLeftRadius: radii.full,
    borderBottomLeftRadius: radii.full,
  },
  fullFill: {
    borderRadius: radii.full,
  },
  track: {
    flex: 1,
    borderTopRightRadius: radii.full,
    borderBottomRightRadius: radii.full,
  },
  fullTrack: {
    borderRadius: radii.full,
  },
})
