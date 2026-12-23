import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { WEEKLY_SETS_RANGE } from "@/application/adapters/workout"
import {
  BAR_HEIGHT,
  IDEAL_RANGE_LABEL_WIDTH,
  IDEAL_RANGE_ROW_HEIGHT,
  IDEAL_RANGE_VALUE_WIDTH,
} from "@/presentation/constants/workout/ideal-range-bars"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"
import type { IdealRangeMode, IdealRangeRow } from "./types"

interface RowProps {
  row: IdealRangeRow
  mode: IdealRangeMode
  scaleMax: number
  onPress?: (row: IdealRangeRow) => void
}

export function Row({ row, mode, scaleMax, onPress }: RowProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const rangeColors = colors.chart.idealRange
  const isWeek = mode === "week"
  const hasReachedRange = isWeek && row.sets >= WEEKLY_SETS_RANGE.min
  function toWidth(sets: number) {
    return `${Math.min(sets / scaleMax, 1) * 100}%` as const
  }
  const valueLabel = isWeek
    ? String(row.sets)
    : row.sets > 0
      ? `+${row.sets}`
      : ""
  const accessibilityLabel = isWeek
    ? `${row.label}: ${row.sets} séries na semana${hasReachedRange ? ", dentro da faixa ideal" : ""}`
    : `${row.label}: ${row.sets} séries neste treino, ${row.contextSets ?? 0} na semana`

  return (
    <Pressable
      onPress={
        onPress
          ? () => {
              onPress(row)
            }
          : undefined
      }
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : "text"}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={
        row.isExpanded === undefined ? undefined : { expanded: row.isExpanded }
      }
      style={styles.container}
    >
      <View style={styles.row}>
        <Text
          variant="sm"
          color={row.sets > 0 ? rangeColors.label : rangeColors.emptyLabel}
          numberOfLines={1}
          style={styles.label}
        >
          {row.label}
        </Text>

        <View style={styles.track}>
          {!!(!isWeek && row.contextSets) && (
            <View
              style={[
                styles.fill,
                {
                  width: toWidth(row.contextSets),
                  backgroundColor: rangeColors.contextFill,
                },
              ]}
            />
          )}

          {row.sets > 0 && (
            <View
              style={[
                styles.fill,
                {
                  width: toWidth(row.sets),
                  backgroundColor: hasReachedRange
                    ? rangeColors.reached
                    : rangeColors.fill,
                },
              ]}
            />
          )}
        </View>

        <Text
          variant="sm"
          color={
            hasReachedRange ? rangeColors.reachedValue : colors.text.primary
          }
          style={styles.value}
        >
          {valueLabel}
        </Text>
      </View>

      {!!(row.isExpanded && row.detail) && (
        <Text variant="caption" tone="muted" style={styles.detail}>
          {row.detail}
        </Text>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: spacing[1],
    },
    detail: {
      paddingLeft: IDEAL_RANGE_LABEL_WIDTH + spacing[2],
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[2],
      minHeight: IDEAL_RANGE_ROW_HEIGHT,
    },
    label: {
      width: IDEAL_RANGE_LABEL_WIDTH,
      fontFamily: fonts.semibold,
    },
    track: {
      flex: 1,
      height: BAR_HEIGHT,
      borderRadius: radii.xs,
      overflow: "hidden",
      backgroundColor: theme.colors.chart.idealRange.track,
    },
    fill: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      borderRadius: radii.xs,
    },
    value: {
      width: IDEAL_RANGE_VALUE_WIDTH,
      textAlign: "right",
      fontFamily: fonts.extrabold,
      fontVariant: ["tabular-nums"],
    },
  }
})
