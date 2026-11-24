import { StyleSheet } from "react-native-unistyles"

export const styles = StyleSheet.create({
  summary: {
    flexDirection: "row",
    alignItems: "center",
  },
  steps: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  flex: {
    flex: 1,
  },
  headline: {
    flexDirection: "row",
    alignItems: "center",
  },
  shrink: {
    flexShrink: 1,
  },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  historyValue: {
    flexShrink: 1,
    textAlign: "right",
  },
  tabular: {
    fontVariant: ["tabular-nums"],
  },
})
