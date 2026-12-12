import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { type EmptyStateAlignment, EmptyStateContext } from "./context"

interface RootProps {
  children: ReactNode
  alignment?: EmptyStateAlignment
}

export const Root = ({ children, alignment = "start" }: RootProps) => {
  return (
    <EmptyStateContext.Provider value={alignment}>
      <View
        style={[styles.container, alignment === "center" && styles.centered]}
      >
        {children}
      </View>
    </EmptyStateContext.Provider>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[4],
  },
  centered: {
    alignItems: "center",
  },
})
