import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"

const DOT_SIZE = 8
const TRACK_HEIGHT = 4
const VALUE_FONT_SIZE = 15

type Props = {
  name: string
  color: string
  consumedLabel: string
  targetLabel: string
  progress: number
  accessibilityLabel: string
}

export const Macro = ({
  name,
  color,
  consumedLabel,
  targetLabel,
  progress,
  accessibilityLabel,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const fillPercent = Math.round(Math.min(Math.max(progress, 0), 1) * 100)

  return (
    <View
      accessible
      accessibilityLabel={accessibilityLabel}
      style={styles.container}
    >
      <View style={styles.name}>
        <View style={[styles.dot, { backgroundColor: color }]} />
        <Text variant="captionStrong" tone="secondary" numberOfLines={1}>
          {name}
        </Text>
      </View>
      <Text style={styles.value} numberOfLines={1}>
        {consumedLabel}
        <Text style={styles.target} tone="muted">
          {` / ${targetLabel}`}
        </Text>
      </Text>
      <View style={[styles.track, { backgroundColor: colors.diet.macroTrack }]}>
        <View
          style={[
            styles.fill,
            { width: `${fillPercent}%`, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacing[1],
  },
  name: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: radii.full,
  },
  value: {
    fontFamily: fonts.extrabold,
    fontSize: VALUE_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  target: {
    fontFamily: fonts.semibold,
    fontSize: VALUE_FONT_SIZE,
  },
  track: {
    height: TRACK_HEIGHT,
    borderRadius: radii.full,
    overflow: "hidden",
  },
  fill: {
    height: TRACK_HEIGHT,
    borderRadius: radii.full,
  },
})
