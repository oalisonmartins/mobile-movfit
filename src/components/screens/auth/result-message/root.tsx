import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { sizes, spacing } from "@/constants/theme"
import { ResultMessageContext, type ResultMessageTone } from "./context"

interface RootProps {
  children: ReactNode
  tone?: ResultMessageTone
}

export const Root = ({ children, tone = "brand" }: RootProps) => {
  return (
    <ResultMessageContext.Provider value={{ tone }}>
      <View style={styles.container}>{children}</View>
    </ResultMessageContext.Provider>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: spacing[5],
    paddingHorizontal: sizes.screen.paddingX + spacing[3],
  },
})
