import { ReactNode } from "react"
import { StyleSheet } from "react-native"
import { useTheme } from "@/contexts/theme"
import { Surface } from "./Surface"

interface BarProps {
  children: ReactNode
}

export const Bar = ({ children }: BarProps) => {
  const { sizes } = useTheme()

  return (
    <Surface accessibilityRole="tablist" style={[styles.container, { padding: sizes.dock.padding }]}>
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
