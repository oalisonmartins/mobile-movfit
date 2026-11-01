import { StyleSheet } from "react-native"
import Animated from "react-native-reanimated"
import { useTheme } from "@/contexts/theme"
import { usePillAnimation } from "./use-pill-animation"

interface PillProps {
  active: string
  itemWidth: number
}

export const Pill = ({ active, itemWidth }: PillProps) => {
  const { colors, sizes, radii } = useTheme()
  const pillStyle = usePillAnimation({ active, itemWidth })

  return (
    <Animated.View
      style={[
        styles.container,
        {
          top: sizes.dock.padding,
          height: sizes.dock.itemHeight,
          borderRadius: radii.full,
          backgroundColor: colors.dock.itemActive.background,
        },
        pillStyle,
      ]}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    pointerEvents: "none",
  },
})
