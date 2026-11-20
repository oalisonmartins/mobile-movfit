import { StyleSheet, useWindowDimensions, View } from "react-native"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { useDockMetrics } from "@/components/common/Dock"
import { Text } from "@/components/common/Text"
import { useReduceMotion } from "@/hooks/use-reduce-motion"
import { useMoreSheet } from "./context"

export const Label = () => {
  const {
    theme: { colors, sizes, spacing, radii, shadows, motion },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const { peekedItem } = useMoreSheet()
  const dockMetrics = useDockMetrics()
  const { width: screenWidth } = useWindowDimensions()

  if (!peekedItem) {
    return null
  }

  const itemOffset = peekedItem.index * (sizes.dock.itemHeight + spacing[1])
  const labelGap = spacing[2]
  const maxWidth =
    screenWidth -
    dockMetrics.moreButtonSize -
    sizes.dock.sideGutter * 2 -
    labelGap

  return (
    <View
      pointerEvents="none"
      style={[
        styles.container,
        {
          top: sizes.dock.padding + itemOffset,
          right: dockMetrics.moreButtonSize + labelGap,
          width: maxWidth,
          height: sizes.dock.itemHeight,
        },
      ]}
    >
      <Animated.View
        key={peekedItem.index}
        entering={reduceMotion ? undefined : FadeIn.duration(motion.fast)}
        exiting={reduceMotion ? undefined : FadeOut.duration(motion.fast)}
      >
        <View
          style={[
            {
              paddingHorizontal: spacing[3.5],
              paddingVertical: spacing[2],
              borderRadius: radii.full,
              borderWidth: 1,
              borderColor: colors.dock.border,
              backgroundColor: colors.sheet.background,
            },
            shadows.cardHover,
          ]}
        >
          <Text
            variant="bodyStrong"
            color={colors.sheet.title}
            numberOfLines={1}
          >
            {peekedItem.label}
          </Text>
        </View>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "flex-end",
  },
})
