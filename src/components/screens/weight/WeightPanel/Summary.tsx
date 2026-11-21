import { ArrowDown, ArrowUp } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, sizes, spacing } from "@/constants/theme"

const VALUE_FONT_SIZE = 48
const VALUE_LINE_HEIGHT = 50
const UNIT_FONT_SIZE = 18

type Props = {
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
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const accent = colors.area.progress.ink
  const ChangeIcon = change !== null && change > 0 ? ArrowUp : ArrowDown

  return (
    <View style={styles.container}>
      {value ? (
        <View style={styles.row} accessibilityRole="summary">
          <Text style={styles.value}>{value}</Text>
          <Text tone="secondary" style={styles.unit}>
            {unit}
          </Text>
          {changeLabel ? (
            <View style={styles.change}>
              <ChangeIcon size={sizes.icon.sm} color={accent} />
              <Text variant="sm" color={accent} style={styles.changeText}>
                {changeLabel}
              </Text>
            </View>
          ) : null}
        </View>
      ) : null}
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
