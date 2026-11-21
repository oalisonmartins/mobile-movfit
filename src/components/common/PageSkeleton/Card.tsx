import type { ReactNode } from "react"
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { spacing } from "@/constants/theme"

export const SKELETON_CARD_RADIUS = 24

type Props = {
  children: ReactNode
  style?: StyleProp<ViewStyle>
}

export const Card = ({ children, style }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface.card },
        style,
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: spacing[4],
    borderRadius: SKELETON_CARD_RADIUS,
  },
})
