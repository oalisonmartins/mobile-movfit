import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"

const BAR_WIDTH = 5
const BAR_RADIUS = 2
const BAR_GAP = 3
const BAR_HEIGHTS = [6, 10, 14, 18, 22] as const

type Props = {
  level: number
  isSelected: boolean
}

export const ActivityLevelMeter = ({ level, isSelected }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const meterColors = colors.onboarding.activityMeter
  const filledColor = isSelected
    ? meterColors.selectedFilled
    : meterColors.filled

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.container}
    >
      {BAR_HEIGHTS.map((height, index) => (
        <View
          key={height}
          style={[
            styles.bar,
            {
              height,
              backgroundColor: index <= level ? filledColor : meterColors.empty,
            },
          ]}
        />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: BAR_GAP,
    height: BAR_HEIGHTS[BAR_HEIGHTS.length - 1],
  },
  bar: {
    width: BAR_WIDTH,
    borderRadius: BAR_RADIUS,
  },
})
