import { StyleSheet } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { usePillAnimation } from "./use-pill-animation"

type Props = {
  active: string
  itemWidth: number
  color: string
}

export const Pill = ({ active, itemWidth, color }: Props) => {
  const {
    theme: { sizes, radii },
  } = useUnistyles()
  const pillStyle = usePillAnimation({ active, itemWidth })

  return (
    <Animated.View
      style={[
        styles.container,
        {
          top: sizes.dock.padding,
          height: sizes.dock.itemHeight,
          borderRadius: radii.full,
          backgroundColor: color,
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
