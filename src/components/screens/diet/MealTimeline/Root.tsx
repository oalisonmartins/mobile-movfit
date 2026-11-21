import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"

const LINE_LEFT = 21
const LINE_WIDTH = 2
const LINE_INSET = 24

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <View
        style={[styles.line, { backgroundColor: colors.diet.timeline.line }]}
      />
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  line: {
    position: "absolute",
    left: LINE_LEFT,
    top: LINE_INSET,
    bottom: LINE_INSET,
    width: LINE_WIDTH,
  },
})
