import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { PeriodPills } from "@/presentation/components/screens/progress/period-pills"
import {
  AREA_FROM_OPACITY,
  CARD_RADIUS,
} from "@/presentation/constants/weight/weight-panel"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { formatTick } from "@/presentation/helpers/charts/format-tick"
import { Chart as ChartPrimitive } from "@/shared/components/charts"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

type Period<T extends string> = {
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

interface ChartProps<T extends string> {
  period: Period<T>
  labels: string[]
  values: number[]
  accessibilityLabel: string
  formatValue: (value: number) => string
  hint: string | null
}

export function Chart<T extends string>({
  period,
  labels,
  values,
  accessibilityLabel,
  formatValue,
  hint,
}: ChartProps<T>) {
  const {
    theme: { colors },
  } = useUnistyles()
  const area = colors.area.progress

  return (
    <View style={styles.card}>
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
          formatTick={formatTick}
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

const styles = StyleSheet.create(theme => {
  return {
    card: {
      gap: spacing[2.5],
      paddingTop: spacing[3.5],
      paddingHorizontal: spacing[3.5],
      paddingBottom: spacing[2.5],
      borderRadius: CARD_RADIUS,
      backgroundColor: theme.colors.surface.card,
    },
    hint: {
      paddingVertical: spacing[6],
      textAlign: "center",
    },
  }
})
