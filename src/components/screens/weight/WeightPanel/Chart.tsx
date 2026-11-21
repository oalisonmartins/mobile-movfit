import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Chart as ChartPrimitive } from "@/components/common/Charts"
import { Text } from "@/components/common/Text"
import { fonts, radii, spacing } from "@/constants/theme"
import { PROGRESS_COPY } from "@/copies/screens/progress"

const CARD_RADIUS = 24
const PILL_HEIGHT = 32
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
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={PROGRESS_COPY.weight.periodLabel}
        style={styles.periods}
      >
        {period.options.map(option => {
          const isSelected = option.value === period.value

          return (
            <Pressable
              key={option.value}
              onPress={() => period.onChange(option.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              style={[
                styles.pill,
                isSelected && { backgroundColor: area.soft },
              ]}
            >
              <Text
                variant="sm"
                color={isSelected ? area.ink : colors.text.muted}
                style={styles.pillText}
              >
                {option.label}
              </Text>
            </Pressable>
          )
        })}
      </View>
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
  periods: {
    flexDirection: "row",
    gap: spacing[1.5],
  },
  pill: {
    height: PILL_HEIGHT,
    paddingHorizontal: spacing[3.5],
    borderRadius: radii.full,
    justifyContent: "center",
  },
  pillText: {
    fontFamily: fonts.bold,
  },
  hint: {
    paddingVertical: spacing[6],
    textAlign: "center",
  },
})
