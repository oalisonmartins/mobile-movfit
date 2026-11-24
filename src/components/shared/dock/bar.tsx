import { ReactNode } from "react"

import { StyleSheet } from "react-native-unistyles"
import { sizes } from "@/constants/theme"
import { Surface } from "./surface"

interface BarProps {
  children: ReactNode
}

export const Bar = ({ children }: BarProps) => {
  return (
    <Surface accessibilityRole="tablist" style={styles.container}>
      {children}
    </Surface>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: sizes.dock.padding,
  },
})
