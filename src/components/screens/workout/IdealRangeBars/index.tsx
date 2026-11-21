import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { radii, spacing } from "@/constants/theme"
import { WEEKLY_SETS_RANGE } from "@/constants/training-volume"
import {
  IDEAL_RANGE_LABEL_WIDTH,
  IDEAL_RANGE_SCALE_MAX,
  IDEAL_RANGE_VALUE_WIDTH,
} from "./constants"
import { Row } from "./Row"
import type { IdealRangeMode, IdealRangeRow } from "./types"

const LABEL_COLUMN_WIDTH = IDEAL_RANGE_LABEL_WIDTH + spacing[2]
const VALUE_COLUMN_WIDTH = IDEAL_RANGE_VALUE_WIDTH + spacing[2]
const HEADER_HEIGHT = 18

type Props = {
  rows: IdealRangeRow[]
  mode?: IdealRangeMode
  rangeLabel?: string
  onRowPress?: (row: IdealRangeRow) => void
}

export const IdealRangeBars = ({
  rows,
  mode = "week",
  rangeLabel = "faixa ideal",
  onRowPress,
}: Props) => {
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
        <View
          style={[
            styles.band,
            {
              left: rangeStart,
              width: rangeWidth,
              backgroundColor: rangeColors.band,
            },
          ]}
        />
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
        {rows.map(row => (
          <Row
            key={row.key}
            row={row}
            mode={mode}
            scaleMax={IDEAL_RANGE_SCALE_MAX}
            onPress={onRowPress}
          />
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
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
  },
  scaleRow: {
    position: "absolute",
    top: 0,
    height: HEADER_HEIGHT,
    flexDirection: "row",
    justifyContent: "space-between",
  },
})

export type { IdealRangeMode, IdealRangeRow }
