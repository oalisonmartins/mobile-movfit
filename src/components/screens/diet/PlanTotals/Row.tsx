import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ProgressTrack } from "@/components/common/Progress"
import { Text } from "@/components/common/Text"
import { formatNumber } from "@/utils/numbers/format-number"
import { describePlanGap } from "@/utils/nutrition/describe-plan-gap"

type Props = {
  label: string
  planned: number
  target: number
  unit: string
  color: string
  isFirst?: boolean
}

export const Row = ({
  label,
  planned,
  target,
  unit,
  color,
  isFirst = false,
}: Props) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const gap = describePlanGap({ planned, target, unit })

  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${formatNumber(planned)} de ${formatNumber(target)} ${unit} na meta diária. ${gap.text}`}
      style={{
        gap: spacing[1.5],
        paddingTop: isFirst ? 0 : spacing[3],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <View style={[styles.line, { gap: spacing[2] }]}>
        <Text variant="bodyStrong" style={styles.label}>
          {label}
        </Text>
        <Text variant="bodyStrong" style={{ fontVariant: ["tabular-nums"] }}>
          {formatNumber(planned)}
          <Text variant="caption" tone="muted">
            {` / ${formatNumber(target)} ${unit}`}
          </Text>
        </Text>
      </View>
      <View style={[styles.line, { gap: spacing[3] }]}>
        <View style={styles.track}>
          <ProgressTrack
            value={target > 0 ? planned / target : 0}
            color={color}
            height={sizes.progress.heightSm}
          />
        </View>
        <Text variant="captionStrong" tone={gap.tone} style={styles.gap}>
          {gap.text}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  line: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    flex: 1,
  },
  track: {
    flex: 1,
  },
  gap: {
    minWidth: 96,
    textAlign: "right",
  },
})
