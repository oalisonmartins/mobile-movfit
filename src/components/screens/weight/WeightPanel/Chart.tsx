import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Chart as ChartPrimitive } from "@/components/common/Charts"
import { Text } from "@/components/common/Text"
import { PeriodPills } from "@/components/screens/progress/PeriodPills"
import { spacing } from "@/constants/theme"
import { PROGRESS_COPY } from "@/copies/screens/progress"

const CARD_RADIUS = 24
const AREA_FROM_OPACITY = 0.28

type Period<T extends string> = {
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

type Props<T extends string> = {
  period: Period<T>
  labels: string[]
  values: number[]
  accessibilityLabel: string
  formatValue: (value: number) => string
  hint: string | null
}

export const Chart = <T extends string>({
  period,
  labels,
  values,
  accessibilityLabel,
  formatValue,
  hint,
}: Props<T>) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const area = colors.area.progress

  return (
    <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
      <PeriodPills
        {...period}
        accessibilityLabel={PROGRESS_COPY.weight.periodLabel}
      />
      {hint ? (
        <Text variant="sm" tone="muted" style={styles.hint}>
          {hint}
        </Text>
      ) : (
        <ChartPrimitive.Root
          labels={labels}
          values={values}
          accessibilityLabel={accessibilityLabel}
        >
          <ChartPrimitive.Plot>
            <ChartPrimitive.Grid />
            <ChartPrimitive.XAxis />
            <ChartPrimitive.Area
              values={values}
              color={area.accent}
              fromOpacity={AREA_FROM_OPACITY}
              toOpacity={0}
            />
            <ChartPrimitive.Cursor />
            <ChartPrimitive.Line values={values} color={area.accent} />
            <ChartPrimitive.Marker values={values} color={area.accent} />
          </ChartPrimitive.Plot>
          <ChartPrimitive.Tooltip
            series={[
              {
                label: PROGRESS_COPY.weight.tooltip,
                color: area.accent,
                values,
              },
            ]}
            formatValue={formatValue}
          />
        </ChartPrimitive.Root>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    gap: spacing[2.5],
    paddingTop: spacing[3.5],
    paddingHorizontal: spacing[3.5],
    paddingBottom: spacing[2.5],
    borderRadius: CARD_RADIUS,
  },
  hint: {
    paddingVertical: spacing[6],
    textAlign: "center",
  },
})
