import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { AreaName } from "@/constants/theme"
import type { WeekBar } from "@/utils/dashboard/summarize-week"

const BARS_HEIGHT = 44
const BAR_WIDTH = 10
const BAR_GAP = 4
const MIN_BAR_HEIGHT = 4
const EMPTY_BAR_OPACITY = 0.35
const BAR_RADIUS = 4

type Props = {
  area: AreaName
  bars: WeekBar[]
  isGoalBars: boolean
}

export const Bars = ({ area, bars, isGoalBars }: Props) => {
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
