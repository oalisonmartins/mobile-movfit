import { ArrowDown, ArrowUp } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fonts, sizes, spacing } from "@/constants/theme"
import {
  UNIT_FONT_SIZE,
  VALUE_FONT_SIZE,
  VALUE_LINE_HEIGHT,
} from "@/constants/weight/weight-panel"
import { Text } from "@/presentation/components/shared/text"

interface SummaryProps {
  value: string | null
  unit: string
  change: number | null
  changeLabel: string | null
  description: string
}

export const Summary = ({
  value,
  unit,
  change,
  changeLabel,
  description,
}: SummaryProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const accent = colors.area.progress.ink
  const ChangeIcon = change !== null && change > 0 ? ArrowUp : ArrowDown

  return (
    <View style={styles.container}>
      {!!value && (
        <View style={styles.row} accessibilityRole="summary">
          <Text style={styles.value}>{value}</Text>

          <Text tone="secondary" style={styles.unit}>
            {unit}
          </Text>

          {!!changeLabel && (
            <View style={styles.change}>
              <ChangeIcon size={sizes.icon.sm} color={accent} />

              <Text variant="sm" color={accent} style={styles.changeText}>
                {changeLabel}
              </Text>
            </View>
          )}
        </View>
      )}

      <Text variant="sm" tone="muted">
        {description}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1],
  },
  row: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing[2],
  },
  value: {
    fontFamily: fonts.extrabold,
    fontSize: VALUE_FONT_SIZE,
    lineHeight: VALUE_LINE_HEIGHT,
    letterSpacing: -1.4,
    fontVariant: ["tabular-nums"],
  },
  unit: {
    fontFamily: fonts.bold,
    fontSize: UNIT_FONT_SIZE,
  },
  change: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[0.5],
    marginLeft: spacing[2],
  },
  changeText: {
    fontFamily: fonts.extrabold,
  },
})
