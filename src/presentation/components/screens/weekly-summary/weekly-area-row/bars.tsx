import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BAR_GAP,
  BAR_RADIUS,
  BAR_WIDTH,
  BARS_HEIGHT,
  EMPTY_BAR_OPACITY,
  MIN_BAR_HEIGHT,
} from "@/presentation/constants/weekly-summary/weekly-area-row"
import type { WeekBar } from "@/presentation/helpers/dashboard/summarize-week/types"
import type { AreaName } from "@/shared/types/components/area-glow"

interface BarsProps {
  area: AreaName
  bars: WeekBar[]
  isGoalBars: boolean
}

export function Bars({ area, bars, isGoalBars }: BarsProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const areaColors = colors.area[area]

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.container}
    >
      {bars.map((bar, index) => {
        const key = `${area}-${index}`

        if (bar === null) {
          return (
            <View
              key={key}
              style={[
                styles.bar,
                {
                  height: BARS_HEIGHT,
                  backgroundColor: areaColors.soft,
                  opacity: EMPTY_BAR_OPACITY,
                },
              ]}
            />
          )
        }

        return (
          <View
            key={key}
            style={[
              styles.bar,
              {
                height: Math.max(MIN_BAR_HEIGHT, Math.round(bar * BARS_HEIGHT)),
                backgroundColor:
                  isGoalBars && bar >= 1 ? areaColors.accent : areaColors.soft,
              },
            ]}
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: BAR_GAP,
    height: BARS_HEIGHT,
  },
  bar: {
    width: BAR_WIDTH,
    borderRadius: BAR_RADIUS,
  },
})
