import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BAR_GAP,
  BAR_HEIGHTS,
  BAR_RADIUS,
  BAR_WIDTH,
} from "@/presentation/constants/onboarding/routine-step"

interface ActivityLevelMeterProps {
  level: number
  isSelected: boolean
}

export function ActivityLevelMeter({
  level,
  isSelected,
}: ActivityLevelMeterProps) {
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
      {BAR_HEIGHTS.map((height, index) => {
        return (
          <View
            key={height}
            style={[
              styles.bar,
              {
                height,
                backgroundColor:
                  index <= level ? filledColor : meterColors.empty,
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
    height: BAR_HEIGHTS[BAR_HEIGHTS.length - 1],
  },
  bar: {
    width: BAR_WIDTH,
    borderRadius: BAR_RADIUS,
  },
})
