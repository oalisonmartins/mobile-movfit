import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  DOT_SIZE,
  TRACK_HEIGHT,
  VALUE_FONT_SIZE,
} from "@/presentation/constants/diet/macro-row"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

interface MacroProps {
  name: string
  color: string
  consumedLabel: string
  targetLabel: string
  progress: number
  accessibilityLabel: string
}

export function Macro({
  name,
  color,
  consumedLabel,
  targetLabel,
  progress,
  accessibilityLabel,
}: MacroProps) {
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

      <View style={styles.track}>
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

const styles = StyleSheet.create(theme => {
  return {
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
      backgroundColor: theme.colors.diet.macroTrack,
    },
    fill: {
      height: TRACK_HEIGHT,
      borderRadius: radii.full,
    },
  }
})
