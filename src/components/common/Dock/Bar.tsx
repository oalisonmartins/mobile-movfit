import { ReactNode } from "react"
import { StyleSheet } from "react-native"
import { useTheme } from "@/contexts/theme"
import { Surface } from "./Surface"

type Props = {
  children: ReactNode
}

export const Bar = ({ children }: Props) => {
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
