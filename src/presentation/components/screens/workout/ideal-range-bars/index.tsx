import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { WEEKLY_SETS_RANGE } from "@/application/adapters/workout"
import {
  HEADER_HEIGHT,
  IDEAL_RANGE_SCALE_MAX,
  LABEL_COLUMN_WIDTH,
  VALUE_COLUMN_WIDTH,
} from "@/presentation/constants/workout/ideal-range-bars"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"
import { Row } from "./row"
import type { IdealRangeMode, IdealRangeRow } from "./types"

interface IdealRangeBarsProps {
  rows: IdealRangeRow[]
  mode?: IdealRangeMode
  rangeLabel?: string
  onRowPress?: (row: IdealRangeRow) => void
}

export function IdealRangeBars({
  rows,
  mode = "week",
  rangeLabel = "faixa ideal",
  onRowPress,
}: IdealRangeBarsProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const rangeColors = colors.chart.idealRange
  const rangeStart =
    `${(WEEKLY_SETS_RANGE.min / IDEAL_RANGE_SCALE_MAX) * 100}%` as const
  const rangeWidth =
    `${((WEEKLY_SETS_RANGE.max - WEEKLY_SETS_RANGE.min) / IDEAL_RANGE_SCALE_MAX) * 100}%` as const

  return (
    <View style={styles.container}>
      <View
        pointerEvents="none"
        style={[
          styles.bandArea,
          { left: LABEL_COLUMN_WIDTH, right: VALUE_COLUMN_WIDTH },
        ]}
      >
        <View style={[styles.band, { left: rangeStart, width: rangeWidth }]} />

        <View
          style={[styles.scaleRow, { left: rangeStart, width: rangeWidth }]}
        >
          <Text variant="micro" color={rangeColors.scale}>
            {WEEKLY_SETS_RANGE.min}
          </Text>

          <Text variant="micro" color={rangeColors.scale}>
            {rangeLabel}
          </Text>

          <Text variant="micro" color={rangeColors.scale}>
            {WEEKLY_SETS_RANGE.max}
          </Text>
        </View>
      </View>

      <View>
        {rows.map(row => {
          return (
            <Row
              key={row.key}
              row={row}
              mode={mode}
              scaleMax={IDEAL_RANGE_SCALE_MAX}
              onPress={onRowPress}
            />
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      paddingTop: HEADER_HEIGHT + spacing[1],
    },
    bandArea: {
      position: "absolute",
      top: 0,
      bottom: 0,
    },
    band: {
      position: "absolute",
      top: HEADER_HEIGHT,
      bottom: 0,
      borderRadius: radii.xs,
      backgroundColor: theme.colors.chart.idealRange.band,
    },
    scaleRow: {
      position: "absolute",
      top: 0,
      height: HEADER_HEIGHT,
      flexDirection: "row",
      justifyContent: "space-between",
    },
  }
})

export type { IdealRangeMode, IdealRangeRow }
