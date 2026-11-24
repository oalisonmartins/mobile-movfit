import type { ReactNode } from "react"
import { type StyleProp, View, type ViewStyle } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { SKELETON_CARD_RADIUS } from "@/constants/page-skeleton"
import { spacing } from "@/constants/theme"

interface CardProps {
  children: ReactNode
  style?: StyleProp<ViewStyle>
}

export const Card = ({ children, style }: CardProps) => {
  return <View style={[styles.container, style]}>{children}</View>
}

const styles = StyleSheet.create(theme => ({
  container: {
    padding: spacing[4],
    borderRadius: SKELETON_CARD_RADIUS,
    backgroundColor: theme.colors.surface.card,
  },
}))
