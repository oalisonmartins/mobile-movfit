import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { sizes, spacing } from "@/constants/theme"
import { ResultMessageContext, type ResultMessageTone } from "./context"

type Props = {
  tone?: ResultMessageTone
  children: ReactNode
}

export const Root = ({ tone = "brand", children }: Props) => {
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
