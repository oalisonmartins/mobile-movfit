import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { type EmptyStateAlignment, EmptyStateContext } from "./context"

type Props = {
  alignment?: EmptyStateAlignment
  children: ReactNode
}

export const Root = ({ alignment = "start", children }: Props) => {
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
