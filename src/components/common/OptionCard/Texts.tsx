import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"

type Props = {
  children: ReactNode
}

export const Texts = ({ children }: Props) => {
  return <View style={styles.container}>{children}</View>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacing[0.5],
  },
})
