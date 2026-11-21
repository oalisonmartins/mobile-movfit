import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, radii, sizes, spacing } from "@/constants/theme"

const BAR_HEIGHT = 10
const BAR_GAP = 3
const REMAINING_LABEL_FONT_SIZE = 15

type Props = {
  dietLabel: string
  remainingValue: string
  remainingLabel: string
  consumedLabel: string
  progress: number
  isOver: boolean
  accessibilityLabel: string
}

export const CalorieBudget = ({
  dietLabel,
  remainingValue,
  remainingLabel,
  consumedLabel,
  progress,
  isOver,
  accessibilityLabel,
}: Props) => {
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
      <View style={styles.label}>
        <Icon name="utensils" size={sizes.icon.sm} color={accent} />
        <Text variant="label" color={accent} numberOfLines={1}>
          {dietLabel}
        </Text>
      </View>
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
          {hasFill ? (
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
          ) : null}
          {isFull ? null : (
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
