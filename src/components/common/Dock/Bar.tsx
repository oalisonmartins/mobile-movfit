import { ReactNode } from "react"
import { StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Surface } from "./Surface"

type Props = {
  children: ReactNode
}

export const Bar = ({ children }: Props) => {
  const {
    theme: { sizes },
  } = useUnistyles()

  return (
    <Surface
      accessibilityRole="tablist"
      style={[styles.container, { padding: sizes.dock.padding }]}
    >
      {children}
    </Surface>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
})
