import { StyleSheet } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { usePillAnimation } from "./use-pill-animation"

type Props = {
  active: string
  itemWidth: number
}

export const Pill = ({ active, itemWidth }: Props) => {
  const {
    theme: { colors, sizes, radii },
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
