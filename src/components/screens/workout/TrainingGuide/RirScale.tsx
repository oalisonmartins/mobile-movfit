import { StyleSheet, View } from "react-native"
import { Text } from "@/components/common/Text"
import { REPS_IN_RESERVE_LEVELS } from "@/constants/reps-in-reserve"
import { useTheme } from "@/contexts/theme"

export const RirScale = () => {
  const { colors, radii, sizes, spacing } = useTheme()

  return (
    <View style={[styles.row, { gap: spacing[1.5] }]}>
      {REPS_IN_RESERVE_LEVELS.map(level => (
        <View
          key={level.value}
          accessible
          accessibilityLabel={`RIR ${level.shortLabel}: ${level.label}${level.isRecommended ? ", faixa ideal" : ""}`}
          style={[
            styles.cell,
            {
              height: sizes.minTouch,
              borderRadius: radii.control,
              backgroundColor: level.isRecommended ? colors.tones.success.soft : colors.surface.subtle,
            },
          ]}
        >
          <Text
            variant="bodyStrong"
            color={level.isRecommended ? colors.tones.success.ink : colors.text.muted}
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {level.shortLabel}
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  cell: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
})
