import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { radii, spacing } from "@/constants/theme"

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii["2xl"],
    paddingHorizontal: spacing[4],
  },
})
