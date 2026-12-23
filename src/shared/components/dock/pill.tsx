import Animated from "react-native-reanimated"
import { StyleSheet } from "react-native-unistyles"
import { usePillAnimation } from "@/shared/hooks/components/use-pill-animation"
import { radii, sizes } from "@/shared/theme"

interface PillProps {
  active: string
  itemWidth: number
  color: string
}

export function Pill({ active, itemWidth, color }: PillProps) {
  const pillStyle = usePillAnimation({ active, itemWidth })

  return (
    <Animated.View
      style={[styles.container, { backgroundColor: color }, pillStyle]}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    pointerEvents: "none",
    top: sizes.dock.padding,
    height: sizes.dock.itemHeight,
    borderRadius: radii.full,
  },
})
